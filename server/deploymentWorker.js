
require('dotenv').config();

const os = require('os');

const {
    triggerBuild,
    getQueueStatus,
    getBuildStatus,
    findBuild,
    getStages,
    getAnalysisReport
} = require('./services/jenkins');

const API_URL = process.env.WORKER_API_URL;
const TOKEN = process.env.WORKER_TOKEN;

const WORKER_ID =
    process.env.WORKER_ID || 'pipelinelab-local-worker';

const POLL_INTERVAL = 5000;

if (!API_URL || !TOKEN || TOKEN.length < 32) {
    console.error('Worker configuration is missing.');
    process.exit(1);
}

const apiBase = new URL(API_URL);

if (
    apiBase.protocol !== 'https:' &&
    !['localhost', '127.0.0.1'].includes(apiBase.hostname)
) {
    throw new Error('Worker API must use HTTPS.');
}

const sleep = ms =>
    new Promise(resolve => setTimeout(resolve, ms));

async function requestOnce(path, body) {
    const response = await fetch(
        `${API_URL.replace(/(?<!\/)\/+$/, '')}${path}`,
        {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${TOKEN}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(body),
            redirect: 'error',
            signal: AbortSignal.timeout(15000)
        }
    );

    if (!response.ok) {
        const error = new Error(
            `Worker API error: ${response.status}`
        );

        error.status = response.status;
        throw error;
    }

    return response.json();
}

async function request(path, body) {
    for (let attempt = 0; ; attempt++) {
        try {
            return await requestOnce(path, body);
        } catch (error) {
            if (
                (
                    error.status &&
                    error.status < 500 &&
                    error.status !== 429
                ) ||
                attempt >= 11 ||
                path === '/claim'
            ) {
                throw error;
            }

            console.warn(
                `Worker API unavailable; retrying in 5 seconds (${attempt + 1}/11).`
            );

            await sleep(POLL_INTERVAL);
        }
    }
}

async function updateStatus(job, status, details = {}) {
    return request(`/${job.id}/status`, {
        claimToken: job.claim_token,
        status,
        ...details
    });
}

async function heartbeat(job) {
    return request(`/${job.id}/heartbeat`, {
        claimToken: job.claim_token
    });
}

function matchesDeployment(build, job) {
    const parameters = (build.actions || [])
        .flatMap(action => action.parameters || []);

    const matches = (name, value) =>
        parameters.some(parameter =>
            parameter.name === name &&
            String(parameter.value) === String(value)
        );

    return (
        matches('COMMIT_SHA', job.commit_sha) &&
        matches('USER_ID', job.user_id) &&
        matches('TARGET_ENV', 'prod')
    );
}

async function collectExecutionDetails(build, job) {
    const artifactPrefix =
        `build/websites/prod/user-${job.user_id}/`;

    const executionDetails = {
        jenkins: {
            number: build.number,
            result: build.result,
            duration: build.duration,
            artifacts: (build.artifacts || [])
                .map(artifact => artifact.relativePath)
                .filter(path =>
                    typeof path === 'string' &&
                    path.startsWith(artifactPrefix)
                )
        }
    };

    try {
        const report = await getAnalysisReport(build.number);

        if (
            report.commitSha === job.commit_sha &&
            String(report.userId) === String(job.user_id) &&
            report.sonar &&
            typeof report.sonar === 'object'
        ) {
            executionDetails.sonar = report.sonar;
        }
    } catch {
        // Older builds may not contain an analysis report.
        console.warn(
            `SonarQube report unavailable for build #${build.number}.`
        );
    }

    return executionDetails;
}

async function processDeployment(job) {
    console.log(`Processing deployment #${job.id}`);

    let queueId = job.queue_id
        ? Number(job.queue_id)
        : null;

    let buildNumber = job.build_number
        ? Number(job.build_number)
        : null;

    try {
        await heartbeat(job);

        // Never repeat a trigger with an uncertain outcome.
        if (!queueId && !buildNumber) {
            if (job.recovering) {
                await updateStatus(job, 'unknown', {
                    errorMessage:
                        'Interrupted before Jenkins queue ID was recorded. Check Jenkins before retrying.'
                });

                return;
            }

            const build = await triggerBuild(
                job.commit_sha,
                job.user_id,
                'prod'
            );

            queueId = build.queueId;

            if (!queueId) {
                throw new Error(
                    'Jenkins queue ID could not be determined.'
                );
            }

            await updateStatus(job, 'queued', {
                queueId
            });
        }

        console.log(`Jenkins queue ID: ${queueId}`);

        // Wait for Jenkins to assign a build number.
        while (!buildNumber && !stopping) {
            await heartbeat(job);

            try {
                const queue = await getQueueStatus(queueId);

                if (queue.cancelled) {
                    await updateStatus(job, 'aborted', {
                        queueId
                    });

                    return;
                }

                buildNumber =
                    queue.executable?.number || null;

            } catch (error) {
                if (error.status !== 404) {
                    throw error;
                }

                const existingBuild =
                    await findBuild(queueId);

                buildNumber =
                    existingBuild?.number || null;
            }

            if (!buildNumber) {
                await sleep(POLL_INTERVAL);
            }
        }

        if (stopping) return;

        console.log(`Jenkins build #${buildNumber}`);

        // Confirm the build belongs to this deployment.
        const initialBuild =
            await getBuildStatus(buildNumber);

        if (!matchesDeployment(initialBuild, job)) {
            await updateStatus(job, 'unknown', {
                errorMessage:
                    'Jenkins build identity mismatch.'
            });

            return;
        }

        await updateStatus(job, 'running', {
            queueId,
            buildNumber
        });

        // Monitor Jenkins until the build finishes.
        while (!stopping) {
            await heartbeat(job);

            const build =
                await getBuildStatus(buildNumber);

            let stages;

            try {
                stages = await getStages(buildNumber);
            } catch {
                // Preserve previously recorded stages.
            }

            const details = {
                queueId,
                buildNumber,
                stages
            };

            if (build.building || !build.result) {
                await updateStatus(
                    job,
                    'running',
                    details
                );

                await sleep(POLL_INTERVAL);
                continue;
            }

            const statusMap = {
                SUCCESS: 'success',
                FAILURE: 'failed',
                ABORTED: 'aborted',
                UNSTABLE: 'unstable',
                NOT_BUILT: 'aborted'
            };

            const finalStatus =
                statusMap[build.result] || 'unknown';

            if (!matchesDeployment(build, job)) {
                await updateStatus(job, 'unknown', {
                    errorMessage:
                        'Jenkins build identity mismatch.'
                });

                return;
            }

            await heartbeat(job);

            details.executionDetails =
                await collectExecutionDetails(build, job);

            await updateStatus(
                job,
                finalStatus,
                details
            );

            console.log(
                `Deployment #${job.id}: ${finalStatus}`
            );

            return;
        }

    } catch (error) {
        console.error(
            `Deployment #${job.id}: ${error.message}`
        );

        // Known builds remain recoverable after lease expiry.
        // Unknown triggers are never submitted again.
        if (!queueId && !buildNumber && !job.recovering) {
            try {
                await updateStatus(job, 'unknown', {
                    errorMessage:
                        'Jenkins trigger outcome uncertain. Check Jenkins before retrying.'
                });
            } catch {
                console.error(
                    'Unable to report deployment status.'
                );
            }
        }
    }
}

let stopping = false;

process.on('SIGINT', () => {
    stopping = true;
    console.log('Worker stopping safely.');
});

process.on('SIGTERM', () => {
    stopping = true;
});

async function startWorker() {
    console.log('====================================');
    console.log('PipelineLab Deployment Worker');
    console.log(`Worker: ${WORKER_ID}`);
    console.log(`Machine: ${os.hostname()}`);
    console.log('====================================');

    while (!stopping) {
        try {
            const result = await request('/claim', {
                workerId: WORKER_ID
            });

            if (result.deployment && !stopping) {
                await processDeployment(result.deployment);
            }

        } catch (error) {
            console.error('Worker:', error.message);
        }

        if (!stopping) {
            await sleep(POLL_INTERVAL);
        }
    }
}

startWorker().catch(error => {
    console.error(error.message);
    process.exitCode = 1;
});

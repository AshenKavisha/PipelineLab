
import { useEffect, useState } from 'react';

import {
  Alert,
  Dialog,
  DialogContent,
  DialogActions,
  DialogTitle,
  Box,
  Button,
  Chip,
  CircularProgress,
  Paper,
  Stack,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TableContainer,
  LinearProgress,
} from '@mui/material';

import {
  CheckCircleRounded,
  ErrorRounded,
  PendingRounded,
  AccountTreeRounded,
  Inventory2Rounded,
  ArchiveRounded,
  CloudDoneRounded,
  LanguageRounded,
  ContentCopyRounded,
  OpenInNewRounded,
  RefreshRounded,
  AccessTimeRounded,
  TerminalRounded,
  ShieldRounded,
  CodeRounded,
  PlayArrowRounded,
  HistoryRounded,
  ArrowForwardRounded,
  KeyboardArrowDownRounded,
} from '@mui/icons-material';

const API = import.meta.env.VITE_API_URL || '/api';

const colors = {
  background: '#0b1120',
  panel: '#111827',
  border: '#263247',
  text: '#e2e8f0',
  muted: '#94a3b8',
  success: '#4ade80',
  running: '#60a5fa',
  failed: '#f87171',
  pending: '#64748b',
};

const panel = {
  p: { xs: 2, md: 3 },
  border: `1px solid ${colors.border}`,
  borderRadius: 4,
  bgcolor: colors.panel,
  color: colors.text,
  mb: 3,
  backgroundImage: 'none',
};

const cell = {
  color: '#cbd5e1',
  borderColor: colors.border,
  py: 2,
};

const logoUrls = {
  github:
    'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg',
  jenkins:
    'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jenkins/jenkins-original.svg',
  sonarqube:
    'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sonarqube/sonarqube-original.svg',
  oracle:
    'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/oracle/oracle-original.svg',
};

const expectedStages = [
  'Checkout',
  'Validate Website Files',
  'SonarQube Analysis',
  'Quality Gate',
  'Generate Analysis Report',
  'Package Website',
  'Archive Artifacts',
  'Publish to Oracle Cloud',
  'Declarative: Post Actions',
];

function normalize(value) {
  return String(value || 'unknown').toLowerCase();
}

function isSuccess(value) {
  return ['success', 'successful'].includes(normalize(value));
}

function isRunning(value) {
  return [
    'running',
    'in_progress',
    'queued',
    'committed',
  ].includes(normalize(value));
}

function isFailed(value) {
  return [
    'failed',
    'failure',
    'aborted',
    'trigger_failed',
    'unstable',
  ].includes(normalize(value));
}

function statusColor(value) {
  if (isSuccess(value)) return colors.success;
  if (isRunning(value)) return colors.running;
  if (isFailed(value)) return colors.failed;
  return colors.pending;
}

function Status({ value }) {
  const status = normalize(value);
  const color = statusColor(status);

  return (
    <Chip
      size="small"
      label={status.replaceAll('_', ' ').toUpperCase()}
      sx={{
        height: 25,
        fontSize: 10,
        fontWeight: 700,
        letterSpacing: 0.5,
        color,
        bgcolor: `${color}15`,
        border: `1px solid ${color}30`,
      }}
    />
  );
}

function StatusIcon({ value }) {
  const color = statusColor(value);

  if (isSuccess(value)) {
    return <CheckCircleRounded sx={{ color, fontSize: 20 }} />;
  }

  if (isFailed(value)) {
    return <ErrorRounded sx={{ color, fontSize: 20 }} />;
  }

  if (isRunning(value)) {
    return <CircularProgress size={17} sx={{ color }} />;
  }

  return <PendingRounded sx={{ color, fontSize: 20 }} />;
}

function date(value) {
  return value ? new Date(value).toLocaleString() : '—';
}

function stageMeta(name) {
  const lower = name.toLowerCase();

  if (lower.includes('github')) {
    return {
      title: 'GitHub',
      subtitle: 'Source control',
      logo: 'github',
      icon: CodeRounded,
      description:
        'Website files are committed to the GitHub playground repository.',
    };
  }

  if (lower.includes('jenkins queue')) {
    return {
      title: 'Jenkins',
      subtitle: 'Build orchestration',
      logo: 'jenkins',
      icon: PlayArrowRounded,
      description:
        'Jenkins receives the deployment request and schedules the pipeline.',
    };
  }

  if (lower.includes('checkout')) {
    return {
      title: 'Checkout',
      subtitle: 'Fetch source',
      logo: 'github',
      icon: CodeRounded,
      description:
        'Jenkins checks out the website files from the requested Git commit.',
    };
  }

  if (lower.includes('validate')) {
    return {
      title: 'Validation',
      subtitle: 'Jenkins · File verification',
      icon: ShieldRounded,
      description:
        'The pipeline verifies that the required website files are present.',
    };
  }

  if (lower.includes('sonarqube')) {
    return { title: 'SonarQube Analysis', subtitle: 'Code quality analysis', logo: 'sonarqube', icon: CodeRounded, description: 'SonarQube analyzes the submitted website source files.' };
  }
  if (lower.includes('quality gate')) {
    return { title: 'Quality Gate', subtitle: 'SonarQube quality checks', logo: 'sonarqube', icon: ShieldRounded, description: 'Jenkins waits for the SonarQube quality gate before continuing.' };
  }
  if (lower.includes('generate analysis report')) {
  return {
    title: 'Analysis Report',
    subtitle: 'SonarQube · API results',
    logo: 'sonarqube',
    icon: ArchiveRounded,
    description:
      'Jenkins retrieves and archives the SonarQube analysis results as a JSON report.',
  };
}
  if (lower.includes('package')) {
    return {
      title: 'Package',
      subtitle: 'Jenkins · Prepare website',
      icon: Inventory2Rounded,
      description:
        'Website files are assembled into a deployable static website package.',
    };
  }

  if (lower.includes('archive')) {
    return {
      title: 'Artifacts',
      subtitle: 'Jenkins · Archive build',
      icon: ArchiveRounded,
      description:
        'Jenkins archives the packaged website as a build artifact.',
    };
  }

  if (lower.includes('oracle') || lower.includes('publish')) {
    return {
      title: 'Oracle Cloud',
      subtitle: 'Cloud publishing',
      logo: 'oracle',
      icon: CloudDoneRounded,
      description:
        'The website is published to the Oracle Cloud hosting infrastructure.',
    };
  }

  if (lower.includes('post actions')) {
    return {
      title: 'Finalize',
      subtitle: 'Jenkins · Post-build actions',
      icon: TerminalRounded,
      description:
        'Jenkins completes the final pipeline actions and records the build result.',
    };
  }

  return {
    title: name,
    subtitle: 'Pipeline stage',
    icon: AccountTreeRounded,
    description: 'Execution stage reported by Jenkins.',
  };
}

function TechLogo({ meta, size = 42 }) {
  const [failed, setFailed] = useState(false);
  const Icon = meta.icon;

  return (
    <Box
      sx={{
        width: size + 16,
        height: size + 16,
        borderRadius: 3,
        bgcolor: '#0b1120',
        border: '1px solid #263247',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      {meta.logo && !failed ? (
        <Box
          component="img"
          src={logoUrls[meta.logo]}
          alt={`${meta.title} logo`}
          onError={() => setFailed(true)}
          sx={{
            width: size,
            height: size,
            objectFit: 'contain',
            filter:
              meta.logo === 'github' ? 'invert(1)' : 'none',
          }}
        />
      ) : (
        <Icon sx={{ fontSize: size, color: '#93c5fd' }} />
      )}
    </Box>
  );
}

function Metric({ label, value, icon: Icon, color = '#60a5fa' }) {
  return (
    <Box
      sx={{
        p: 2,
        bgcolor: colors.background,
        border: `1px solid ${colors.border}`,
        borderRadius: 3,
        minWidth: 0,
      }}
    >
      <Stack direction="row" alignItems="center" spacing={1}>
        <Icon sx={{ color, fontSize: 19 }} />
        <Typography
          variant="caption"
          sx={{ color: colors.muted, fontWeight: 600 }}
        >
          {label}
        </Typography>
      </Stack>

      <Typography
        sx={{
          mt: 1,
          fontSize: { xs: 19, md: 25 },
          fontWeight: 750,
          overflowWrap: 'anywhere',
        }}
      >
        {value}
      </Typography>
    </Box>
  );
}

function FlowConnector({ from, to }) {
  const running = isSuccess(from) && isRunning(to);
  const complete = isSuccess(from) && isSuccess(to);
  const failed = isSuccess(from) && isFailed(to);

  const color = complete
    ? colors.success
    : running
      ? colors.running
      : failed
        ? colors.failed
        : '#334155';

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', height: 30, color }}>
      <Box sx={{ width: 2, height: 16, bgcolor: color, boxShadow: complete ? `0 0 8px ${color}60` : 'none' }} />
      <KeyboardArrowDownRounded sx={{ fontSize: 20, mt: -0.8 }} />
    </Box>
  );
}

function StageCard({ stage, selected, onClick }) {
  const meta = stageMeta(stage.name);
  const color = statusColor(stage.status);
  const running = isRunning(stage.status);

  return (
    <Box
      component="button"
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      sx={{
        position: 'relative',
        width: '100%',
        minWidth: 0,
        minHeight: 88,
        flexShrink: 0,
        p: 2,
        borderRadius: 3,
        border: `1px solid ${
          selected ? '#60a5fa' : `${color}55`
        }`,
        bgcolor: selected ? '#17243b' : '#0b1120',
        color: colors.text,
        fontFamily: 'inherit',
        textAlign: 'left',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        boxShadow: selected
          ? '0 0 0 2px #60a5fa25'
          : 'none',

        '&:hover': {
          bgcolor: '#172033',
          borderColor: color,
          transform: 'translateY(-3px)',
          boxShadow: `0 8px 25px ${color}15`,
        },

        '&:focus-visible': {
          outline: '2px solid #60a5fa',
          outlineOffset: 3,
        },

        '@keyframes stagePulse': {
          '0%, 100%': {
            boxShadow: '0 0 0 0 #60a5fa15',
          },
          '50%': {
            boxShadow: '0 0 20px 2px #60a5fa35',
          },
        },

        animation: running
          ? 'stagePulse 2s ease-in-out infinite'
          : 'none',

        '@media (prefers-reduced-motion: reduce)': {
          animation: 'none',
          transition: 'none',
        },
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          top: 10,
          right: 10,
        }}
      >
        <StatusIcon value={stage.status} />
      </Box>

      <Stack
        direction="row"
        alignItems="center"
        spacing={1.5}
        sx={{ height: '100%' }}
      >
        <TechLogo key={meta.title} meta={meta} size={36} />

        <Box
          sx={{
            flex: 1,
            width: '100%',
            textAlign: 'left',
            pr: 3,
          }}
        >
          <Typography
            sx={{ fontWeight: 700, fontSize: 13 }}
          >
            {meta.title}
          </Typography>

          <Typography
            sx={{
              fontSize: 10,
              color: colors.muted,
              mt: 0.5,
            }}
          >
            {meta.subtitle}
          </Typography>

          <Box sx={{ mt: 1.2 }}>
            <Status value={stage.status} />
          </Box>

          <Typography
            variant="caption"
            sx={{
              display: 'block',
              color: colors.muted,
              mt: 0.7,
            }}
          >
            {Number.isFinite(stage.durationMillis)
              ? `${(stage.durationMillis / 1000).toFixed(1)} s`
              : '—'}
          </Typography>

          <Stack
  direction="row"
  alignItems="center"
  spacing={0.5}
  sx={{ mt: 1.5, color: '#60a5fa' }}
>
  <Typography
    variant="caption"
    sx={{ fontWeight: 600 }}
  >
    View details
  </Typography>

  <ArrowForwardRounded sx={{ fontSize: 15 }} />
</Stack>
        </Box>
      </Stack>
    </Box>
  );
}


function ExecutionDetails({ stage, build }) {
  const details = build.execution_details || {};
  const sonar = details.sonar?.analysisVerified === true ? details.sonar : null;
  const jenkins = details.jenkins;
  const github = details.github;

  const name = stage.name.toLowerCase();

  const display = (value) =>
    value === null || value === undefined || value === ''
      ? 'Not available'
      : String(value);

  const percentage = (value) =>
    value == null ? 'Not available' : `${value}%`;

  const duration = (value) =>
    Number.isFinite(value)
      ? `${(value / 1000).toFixed(1)} seconds`
      : 'Not available';

  const rating = (value) =>
    ({
      1: 'A',
      2: 'B',
      3: 'C',
      4: 'D',
      5: 'E',
    })[Number(value)] || 'Not available';

  const sectionStyle = {
    mt: 2.5,
    p: 2,
    borderRadius: 3,
    bgcolor: '#111827',
    border: `1px solid ${colors.border}`,
  };

  const fieldStyle = {
    p: 1.5,
    bgcolor: '#0b1120',
    border: `1px solid ${colors.border}`,
    borderRadius: 2,
    minWidth: 0,
  };

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: {
      xs: '1fr',
      sm: 'repeat(2, minmax(0, 1fr))',
    },
    gap: 1.5,
    mt: 2,
  };

  const renderFields = (fields) => (
    <Box sx={gridStyle}>
      {fields.map(([label, value, color]) => (
        <Box key={label} sx={fieldStyle}>
          <Typography
            variant="caption"
            color={colors.muted}
          >
            {label}
          </Typography>

          <Typography
            fontWeight={650}
            sx={{
              mt: 0.5,
              color: color || colors.text,
              overflowWrap: 'anywhere',
            }}
          >
            {display(value)}
          </Typography>
        </Box>
      ))}
    </Box>
  );

  const unavailable = (
    <Alert severity="info" sx={{ mt: 2 }}>
      Verified execution report is not available for this deployment yet.
    </Alert>
  );

  // ==========================================
  // GITHUB COMMIT
  // ==========================================

  if (name === 'github commit' || name === 'checkout') {
    return (
      <Box sx={sectionStyle}>
        <Typography fontWeight={700}>
          Source Control Details
        </Typography>

        {renderFields([
          ['Repository', github?.repository],
          ['Commit SHA', build.commit_sha],
          ['Commit message', github?.message],
          ['Branch', github?.branch],
          ['Commit timestamp', github?.timestamp ? date(github.timestamp) : null],
        ])}

        {Array.isArray(github?.files) && (
          <Stack spacing={1} sx={{ mt: 2 }}>
            <Typography
              variant="caption"
              color={colors.muted}
            >
              Changed files
            </Typography>

            {github.files.map((file, index) => (
              <Box key={index} sx={fieldStyle}>
                <Typography
                  variant="body2"
                  sx={{ overflowWrap: 'anywhere' }}
                >
                  {typeof file === 'string'
                    ? file
                    : file.filename}
                </Typography>
              </Box>
            ))}
          </Stack>
        )}
      </Box>
    );
  }

  // ==========================================
  // JENKINS BUILD
  // ==========================================

  if (
    name === 'jenkins queue' ||
    name.includes('post actions')
  ) {
    return (
      <Box sx={sectionStyle}>
        <Typography fontWeight={700}>
          Jenkins Build Information
        </Typography>

        {renderFields([
          ['Queue ID', build.queue_id],
          ['Build number', build.build_number],
          ['Build result', jenkins?.result],
          ['Build duration', duration(jenkins?.duration)],
          ['Deployment status', build.status],
          ['Finished at',
            build.finished_at
              ? date(build.finished_at)
              : null],
        ])}
      </Box>
    );
  }

  // ==========================================
  // WEBSITE VALIDATION
  // ==========================================

  if (name.includes('validate')) {
    return (
      <Box sx={sectionStyle}>
        <Typography fontWeight={700}>
          Website File Validation
        </Typography>
        <Typography variant="caption" color={colors.muted}>Expected checks inferred from Jenkins stage status, not individual API results.</Typography>

        {isSuccess(stage.status) ? (
          <Stack spacing={1.5} sx={{ mt: 2 }}>
            {[
              'Website directory verified',
              'index.html exists and is not empty',
              'style.css exists',
              'Symbolic link checks passed',
            ].map((label) => (
              <Stack
                key={label}
                direction="row"
                spacing={1}
                alignItems="center"
              >
                <CheckCircleRounded
                  sx={{
                    color: colors.success,
                    fontSize: 19,
                  }}
                />

                <Typography variant="body2">
                  {label}
                </Typography>
              </Stack>
            ))}
          </Stack>
        ) : (
          <Typography
            variant="body2"
            color={colors.muted}
            sx={{ mt: 2 }}
          >
            Successful validation has not been confirmed.
          </Typography>
        )}
      </Box>
    );
  }

  // ==========================================
  // SONARQUBE ANALYSIS
  // ==========================================

  if (name === 'sonarqube analysis') {
    return (
      <Box sx={sectionStyle}>
        <Typography fontWeight={700}>
          SonarQube Analysis Results
        </Typography>

        {!sonar ? unavailable : (
          <>
            {renderFields([
              [
                'Bugs',
                sonar.bugs,
                sonar.bugs === 0
                  ? colors.success
                  : colors.failed,
              ],
              [
                'Vulnerabilities',
                sonar.vulnerabilities,
                sonar.vulnerabilities === 0
                  ? colors.success
                  : '#fbbf24',
              ],
              ['Code smells', sonar.codeSmells],
              ['Security hotspots', sonar.securityHotspots],
              ['Lines of code', sonar.linesOfCode],
              ['Code duplication', percentage(sonar.duplication)],
              ['Code coverage', percentage(sonar.coverage)],
              ['Reliability rating', rating(sonar.reliabilityRating)],
              ['Security rating', rating(sonar.securityRating)],
              [
                'Maintainability rating',
                rating(sonar.maintainabilityRating),
              ],
            ])}

            <Typography
              variant="caption"
              color={colors.muted}
              sx={{ display: 'block', mt: 2 }}
            >
              Report captured: {date(sonar.analyzedAt)}
            </Typography>

            <Typography
              variant="caption"
              color={colors.muted}
            >
              Verified analysis report for this deployment.
            </Typography>
          </>
        )}
      </Box>
    );
  }

  // ==========================================
  // QUALITY GATE
  // ==========================================

  if (name === 'quality gate') {
    return (
      <Box sx={sectionStyle}>
        <Typography fontWeight={700}>
          Quality Gate Results
        </Typography>

        {!sonar ? unavailable : (
          <>
            <Alert
              severity={
                sonar.qualityGate === 'OK'
                  ? 'success'
                  : sonar.qualityGate === 'ERROR'
                    ? 'error'
                    : 'info'
              }
              sx={{ mt: 2 }}
            >
              {sonar.qualityGate === 'OK'
                ? 'Quality Gate passed.'
                : sonar.qualityGate === 'ERROR'
                  ? 'Quality Gate failed.'
                  : 'Quality Gate result unavailable.'}
            </Alert>

            {(Array.isArray(sonar.conditions) ? sonar.conditions : []).map(
              (condition, index) => (
                <Box
                  key={index}
                  sx={{ ...fieldStyle, mt: 1.5 }}
                >
                  <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent="space-between"
                    gap={1}
                  >
                    <Typography
                      fontWeight={650}
                      variant="body2"
                    >
                      {String(condition.metricKey || '')
                        .replaceAll('_', ' ')}
                    </Typography>

                    <Status
                      value={
                        condition.status === 'OK'
                          ? 'success'
                          : condition.status === 'ERROR'
                            ? 'failed'
                            : 'unknown'
                      }
                    />
                  </Stack>

                  {renderFields([
                    ['Actual value', condition.actualValue],
                    ['Error threshold', condition.errorThreshold],
                    ['Comparator', condition.comparator],
                  ])}
                </Box>
              )
            )}

            <Typography
              variant="caption"
              color={colors.muted}
              sx={{ display: 'block', mt: 2 }}
            >
              Passing the Quality Gate does not necessarily
              mean the website has no existing vulnerabilities.
            </Typography>
          </>
        )}
      </Box>
    );
  }

  // ==========================================
  // ANALYSIS REPORT
  // ==========================================

  if (name === 'generate analysis report') {
    return (
      <Box sx={sectionStyle}>
        <Typography fontWeight={700}>
          Analysis Report
        </Typography>

        {!sonar ? unavailable : (
          renderFields([
            ['Report file', 'pipeline-analysis.json'],
            ['Project', sonar.projectKey],
            ['Quality Gate', sonar.qualityGate],
            ['Captured at', date(sonar.analyzedAt)],
          ])
        )}
      </Box>
    );
  }

  // ==========================================
  // PACKAGE AND ARTIFACTS
  // ==========================================

  if (
    name.includes('package') ||
    name.includes('archive')
  ) {
    const artifacts = Array.isArray(jenkins?.artifacts) ? jenkins.artifacts.filter((file) => typeof file === "string") : [];

    return (
      <Box sx={sectionStyle}>
        <Typography fontWeight={700}>
          Website Build Artifacts
        </Typography>

        {artifacts.length === 0 ? unavailable : (
          <Stack spacing={1.5} sx={{ mt: 2 }}>
            {artifacts.map((file, index) => (
              <Stack
                key={index}
                direction="row"
                alignItems="center"
                spacing={1.5}
                sx={fieldStyle}
              >
                <ArchiveRounded
                  sx={{ color: colors.running }}
                />

                <Box sx={{ minWidth: 0 }}>
                  <Typography fontWeight={650}>
                    {file.split('/').pop()}
                  </Typography>

                  <Typography
                    variant="caption"
                    color={colors.muted}
                    sx={{ overflowWrap: 'anywhere' }}
                  >
                    {file}
                  </Typography>
                </Box>
              </Stack>
            ))}
          </Stack>
        )}
      </Box>
    );
  }

  // ==========================================
  // ORACLE CLOUD
  // ==========================================

  if (name.includes('oracle')) {
    const published =
      isSuccess(stage.status) &&
      /^[1-9][0-9]{0,17}$/.test(
        String(build.user_id)
      );

    const url = published
      ? `https://pipelinelab-sites.duckdns.org/user-${build.user_id}/`
      : null;

    return (
      <Box sx={sectionStyle}>
        <Typography fontWeight={700}>
          Oracle Cloud Publishing
        </Typography>

        {renderFields([
          ['Cloud provider', 'Oracle Cloud'],
          ['Deployment type', 'Static website'],
          ['Publishing status', stage.status],
        ])}

        {url && (
          <>
            <Button
              variant="contained"
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              endIcon={<OpenInNewRounded />}
              sx={{
                mt: 2,
                bgcolor: '#22c55e',
                color: '#052e16',
                fontWeight: 700,
                textTransform: 'none',
              }}
            >
              View Live Website
            </Button>

            <Typography
              variant="caption"
              color={colors.muted}
              sx={{ display: 'block', mt: 1 }}
            >
              Opens the currently published website,
              not a historical snapshot.
            </Typography>
          </>
        )}
      </Box>
    );
  }

  return null;
}


function PipelineFlow({ stages, build }) {
  const [selectedName, setSelectedName] = useState(null);

  const selected =
    stages.find((stage) => stage.name === selectedName) || stages[0];

  const meta = stageMeta(selected.name);

  const completed = stages.filter((stage) =>
    isSuccess(stage.status)
  ).length;

  const skipped = stages.filter((stage) =>
    ['not_executed', 'skipped'].includes(
      normalize(stage.status)
    )
  ).length;

  const progress =
    ((completed + skipped) / stages.length) * 100;

  const progressColor = isFailed(build.status)
    ? colors.failed
    : isSuccess(build.status)
      ? colors.success
      : colors.running;

  return (
    <Stack spacing={2.5}>
      <Box>
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          sx={{ mb: 1.2 }}
        >
          <Stack direction="row" alignItems="center" spacing={1}>
            <AccountTreeRounded
              sx={{ color: '#60a5fa', fontSize: 20 }}
            />

            <Typography fontWeight={700}>
              Pipeline workflow
            </Typography>
          </Stack>

          <Typography
            variant="caption"
            sx={{ color: progressColor, fontWeight: 700 }}
          >
            {completed}/{stages.length} successful
          </Typography>
        </Stack>

        <Stack
  direction="row"
  alignItems="center"
  spacing={1}
  sx={{ mb: 2 }}
>
  <Typography
    variant="body2"
    sx={{ color: '#94a3b8' }}
  >
    Click any pipeline stage to explore its execution
    details and real-time results.
  </Typography>
</Stack>

        <LinearProgress
          variant="determinate"
          value={progress}
          sx={{
            height: 6,
            borderRadius: 10,
            bgcolor: '#1e293b',
            '& .MuiLinearProgress-bar': {
              bgcolor: progressColor,
              borderRadius: 10,
              transition: 'transform 0.5s ease',
            },
          }}
        />
      </Box>

      <Box
        sx={{
          p: { xs: 2, md: 3 },
          borderRadius: 3,
          border: `1px solid ${colors.border}`,
          bgcolor: '#0b1120',
          backgroundImage:
            'radial-gradient(#33415555 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'stretch',
            maxWidth: 640,
            mx: 'auto',
            py: 1,
          }}
        >
          {stages.map((stage, index) => (
            <Box
              key={`${stage.name}-${index}`}
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'stretch',
                flexShrink: 0,
              }}
            >
              {index > 0 && (
                <FlowConnector
                  from={stages[index - 1].status}
                  to={stage.status}
                />
              )}

              <StageCard
                stage={stage}
                selected={selectedName === stage.name}
                onClick={() => setSelectedName(stage.name)}
              />
            </Box>
          ))}
        </Box>

        <Typography
          variant="caption"
          sx={{
            display: 'block',
            color: colors.muted,
            textAlign: 'center',
            mt: 1,
          }}
        >
          Interactive workflow · Select any stage to inspect its execution details.
          Follow the arrows from top to bottom.
        </Typography>
      </Box>

      {/* Selected stage details */}

      <Dialog
        open={selectedName !== null}
        onClose={() => setSelectedName(null)}
        fullWidth
        maxWidth="sm"
        aria-labelledby="stage-dialog-title"
        slotProps={{
  paper: {
    sx: {
      bgcolor: '#0b1120',
      color: '#e2e8f0',
      border: '1px solid #263247',
      borderRadius: 3,
      backgroundImage: 'none',
      '& .MuiTypography-root': {
        color: '#e2e8f0',
      },
      '& .MuiTypography-caption': {
        color: '#94a3b8',
      },
    },
  },
}}
      >
        <DialogTitle id="stage-dialog-title">Stage execution details</DialogTitle>
        <DialogContent dividers sx={{ borderColor: colors.border }}>
        <Stack
          direction="row"
          alignItems="center"
          spacing={2}
        >
          <TechLogo key={meta.title} meta={meta} size={30} />

          <Box sx={{ flex: 1 }}>
            <Typography
              variant="caption"
              sx={{
                color: colors.muted,
                letterSpacing: 1,
              }}
            >
              STAGE {stages.indexOf(selected) + 1}
            </Typography>

            <Typography fontWeight={700}>
              {selected.name}
            </Typography>
          </Box>

          <Status value={selected.status} />
        </Stack>

        <Typography
          variant="body2"
          sx={{ color: colors.muted, mt: 2 }}
        >
          {meta.description}
        </Typography>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, 1fr)',
            },
            gap: 2,
            mt: 2,
          }}
        >
          <Box>
            <Typography
              variant="caption"
              color={colors.muted}
            >
              Execution status
            </Typography>

            <Typography
              fontWeight={600}
              color={statusColor(selected.status)}
            >
              {normalize(selected.status)
                .replaceAll('_', ' ')
                .toUpperCase()}
            </Typography>
          </Box>

          <Box>
            <Typography
              variant="caption"
              color={colors.muted}
            >
              Execution duration
            </Typography>

            <Typography fontWeight={600}>
              {Number.isFinite(selected.durationMillis)
                ? `${(
                    selected.durationMillis / 1000
                  ).toFixed(1)} seconds`
                : 'Not available'}
            </Typography>
          </Box>
        </Box>

        <ExecutionDetails
          stage={selected}
          build={build}
        />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setSelectedName(null)} sx={{ color: colors.running }}>Close</Button>
        </DialogActions>
      </Dialog>
    </Stack>
  );
}

async function request(path, signal) {
  const response = await fetch(`${API}${path}`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('token')}`,
    },
    signal,
  });

  if (response.status === 401) {
    throw Object.assign(new Error('Session expired.'), {
      unauthorized: true,
    });
  }

  if (!response.ok) {
    throw new Error(
      `Deployment API returned ${response.status}.`
    );
  }

  return response.json();
}

export default function DeploymentMonitor({
  userId,
  visible,
  showPipeline,
  showHistory,
  selectedId,
  onSelect,
  onOpenPipeline,
  onUnauthorized,
}) {
  const [rows, setRows] = useState([]);
  const [detail, setDetail] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [refresh, setRefresh] = useState(0);
  const [copyResult, setCopyResult] = useState(null);

  useEffect(() => {
    if (!visible) return;

    const controller = new AbortController();
    let timer;

    async function poll() {
      try {
        const data = await request(
          '/deployments',
          controller.signal
        );

        if (controller.signal.aborted) return;

        setRows(data.deployments);

        const id =
          selectedId ?? data.deployments[0]?.id;

        if (id != null && showPipeline) {
          const result = await request(
            `/deployments/${id}`,
            controller.signal
          );

          if (!controller.signal.aborted) {
            setDetail(result);
          }
        } else {
          setDetail(null);
        }

        if (!controller.signal.aborted) {
          setError('');
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          if (err.unauthorized) {
            onUnauthorized();
          } else {
            setError(err.message);
          }
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
          timer = setTimeout(poll, 5000);
        }
      }
    }

    void poll();

    return () => {
      controller.abort();
      clearTimeout(timer);
    };

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible, selectedId, showPipeline, refresh]);

  if (!visible) return null;

  const current = selectedId ?? rows[0]?.id;

  const active =
    detail?.deployment?.id === current ? detail : null;

  const build = active?.deployment;

  const actualStages =
    active?.stagesAvailable && Array.isArray(active.stages)
      ? active.stages
      : [];

  const published =
    build?.status === 'success' &&
    actualStages.some(
      (stage) =>
        stage.name === 'Publish to Oracle Cloud' &&
        isSuccess(stage.status)
    );

  const liveUrl =
    published &&
    /^[1-9][0-9]{0,17}$/.test(String(userId))
      ? `https://pipelinelab-sites.duckdns.org/user-${userId}/`
      : null;

  const elapsed =
    build?.finished_at && build?.created_at
      ? (
          Date.parse(build.finished_at) -
          Date.parse(build.created_at)
        ) / 1000
      : null;

  const validDuration =
    Number.isFinite(elapsed) && elapsed >= 0;

  const stages = build
    ? [
        {
          name: 'GitHub commit',
          status: build.commit_sha
            ? 'success'
            : 'pending',
        },
        {
          name: 'Jenkins queue',
          status: build.build_number
            ? 'success'
            : build.queue_id
              ? 'queued'
              : 'pending',
        },

        ...expectedStages
          .filter((name) => {
            if (name === 'Generate Analysis Report') {
              return actualStages.some(
                (stage) => stage.name === name
              );
            }

            return true;
          })
          .map(
            (name) =>
              actualStages.find(
                (stage) => stage.name === name
              ) || {
                name,
                status: [
                  'pending',
                  'committed',
                  'queued',
                  'running',
                ].includes(normalize(build.status))
                  ? 'pending'
                  : 'unknown',
              }
          ),

        ...actualStages.filter(
          (stage) =>
            !expectedStages.includes(stage.name)
        ),
      ]
    : [];

  const completed = stages.filter((stage) =>

    isSuccess(stage.status)
  ).length;

  async function copyUrl() {
    try {
      await navigator.clipboard.writeText(liveUrl);

      setCopyResult({
        id: build.id,
        ok: true,
      });
    } catch {
      setCopyResult({
        id: build.id,
        ok: false,
      });
    }
  }

  return (
    <Stack spacing={2}>
      {error && (
        <Alert severity="warning">
          Live refresh failed: {error}. Previously loaded
          data may be stale.
        </Alert>
      )}

      {showPipeline && (
        <Paper sx={panel}>
          {/* Header */}

          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            flexWrap="wrap"
            gap={2}
          >
            <Stack
              direction="row"
              alignItems="center"
              spacing={1.5}
            >
              <Box
                sx={{
                  p: 1.3,
                  bgcolor: '#2563eb20',
                  borderRadius: 3,
                  display: 'flex',
                }}
              >
                <AccountTreeRounded
                  sx={{ color: '#60a5fa' }}
                />
              </Box>

              <Box>
                <Typography
                  variant="h6"
                  fontWeight={750}
                >
                  Deployment Pipeline
                </Typography>

                <Typography
                  variant="caption"
                  color={colors.muted}
                >
                  CI/CD execution and cloud publishing
                </Typography>
              </Box>
            </Stack>

            <Button
              variant="outlined"
              size="small"
              startIcon={<RefreshRounded />}
              onClick={() => setRefresh((v) => v + 1)}
              sx={{
                borderColor: '#334155',
                color: colors.text,
                borderRadius: 2,
                textTransform: 'none',
              }}
            >
              Refresh
            </Button>
          </Stack>

          <Stack
            direction="row"
            alignItems="center"
            spacing={1}
            sx={{ mt: 2 }}
          >
            <Box
              sx={{
                width: 7,
                height: 7,
                borderRadius: '50%',
                bgcolor: error ? '#f87171' : '#4ade80',
                boxShadow: error
                  ? 'none'
                  : '0 0 10px #4ade8070',
              }}
            />

            <Typography
              variant="caption"
              color={colors.muted}
            >
              {error
                ? 'Live refresh interrupted'
                : 'Live monitoring · Refreshes every 5 seconds'}
            </Typography>
          </Stack>

          {loading ? (
            <Box
              sx={{
                py: 6,
                display: 'flex',
                justifyContent: 'center',
              }}
            >
              <CircularProgress size={28} />
            </Box>
          ) : !build ? (
            <Box
              sx={{
                py: 6,
                textAlign: 'center',
                color: colors.muted,
              }}
            >
              <AccountTreeRounded
                sx={{ fontSize: 44, mb: 1 }}
              />

              <Typography>
                {rows.length
                  ? 'Loading selected deployment…'
                  : 'No tracked deployments yet.'}
              </Typography>
            </Box>
          ) : (
            <Stack spacing={3} sx={{ mt: 3 }}>
              {/* Deployment identity */}

              <Stack
                direction="row"
                alignItems="center"
                gap={1}
                flexWrap="wrap"
              >
                <Typography
                  variant="h5"
                  fontWeight={750}
                >
                  Deployment #{build.id}
                </Typography>

                <Status value={build.status} />
              </Stack>

              {/* Summary metrics */}

              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: {
                    xs: 'repeat(2, minmax(0, 1fr))',
                    lg: 'repeat(4, minmax(0, 1fr))',
                  },
                  gap: 1.5,
                }}
              >
                <Metric
                  label="Total duration"
                  value={
                    validDuration
                      ? `${elapsed.toFixed(1)}s`
                      : '—'
                  }
                  icon={AccessTimeRounded}
                />

                <Metric
                  label="Stages passed"
                  value={`${completed}/${stages.length}`}
                  icon={CheckCircleRounded}
                  color="#4ade80"
                />

                <Metric
                  label="Jenkins build"
                  value={`#${build.build_number ?? '—'}`}
                  icon={TerminalRounded}
                  color="#fbbf24"
                />

                <Metric
                  label="Git commit"
                  value={
                    build.commit_sha?.slice(0, 7) || 'Pending'
                  }
                  icon={CodeRounded}
                  color="#c084fc"
                />
              </Box>

              {/* Deployment metadata */}

              <Stack
                direction={{ xs: 'column', md: 'row' }}
                gap={2}
                justifyContent="space-between"
              >
                <Box>
                  <Typography
                    variant="caption"
                    color={colors.muted}
                  >
                    Started
                  </Typography>

                  <Typography variant="body2">
                    {date(build.created_at)}
                  </Typography>
                </Box>

                <Box>
                  <Typography
                    variant="caption"
                    color={colors.muted}
                  >
                    Finished
                  </Typography>

                  <Typography variant="body2">
                    {date(build.finished_at)}
                  </Typography>
                </Box>

                <Box>
                  <Typography
                    variant="caption"
                    color={colors.muted}
                  >
                    Queue ID
                  </Typography>

                  <Typography variant="body2">
                    #{build.queue_id ?? '—'}
                  </Typography>
                </Box>
              </Stack>

              {build.error_message && (
                <Alert severity="warning">
                  {build.error_message}
                </Alert>
              )}

              {!active.stagesAvailable && (
                <Alert severity="info">
                  Waiting for Jenkins stage details.
                  Unreported stages are not confirmed.
                </Alert>
              )}

              {/* Interactive workflow */}

              <PipelineFlow
                key={build.id}
                stages={stages}
                build={build}
              />

              {/* Cloud publishing */}

              {liveUrl ? (
                <Box
                  sx={{
                    position: 'relative',
                    overflow: 'hidden',
                    p: { xs: 2, md: 3 },
                    borderRadius: 4,
                    border: '1px solid #166534',
                    background:
                      'linear-gradient(135deg, #052e1635, #0b1120 75%)',
                  }}
                >
                  <Stack
                    direction="row"
                    alignItems="center"
                    spacing={2}
                  >
                    <Box
                      sx={{
                        p: 1.7,
                        bgcolor: '#22c55e18',
                        border: '1px solid #22c55e40',
                        borderRadius: 3,
                        display: 'flex',
                      }}
                    >
                      <LanguageRounded
                        sx={{
                          fontSize: 32,
                          color: '#4ade80',
                        }}
                      />
                    </Box>

                    <Box sx={{ flex: 1 }}>
                      <Typography
                        variant="h6"
                        fontWeight={750}
                        color="#4ade80"
                      >
                        Your website is live!
                      </Typography>

                      <Typography
                        variant="body2"
                        color={colors.muted}
                      >
                        Successfully published to Oracle Cloud.
                      </Typography>
                    </Box>

                    <CheckCircleRounded
                      sx={{
                        color: '#4ade80',
                        fontSize: 28,
                      }}
                    />
                  </Stack>

                  <Box
                    sx={{
                      mt: 2.5,
                      p: 1.8,
                      bgcolor: '#0b1120',
                      border: '1px solid #263247',
                      borderRadius: 2,
                    }}
                  >
                    <Typography
                      variant="caption"
                      color={colors.muted}
                    >
                      PUBLIC WEBSITE URL
                    </Typography>

                    <Typography
                      variant="body2"
                      sx={{
                        mt: 0.5,
                        color: '#86efac',
                        fontFamily: 'monospace',
                        overflowWrap: 'anywhere',
                      }}
                    >
                      {liveUrl}
                    </Typography>
                  </Box>

                  <Stack
                    direction={{ xs: 'column', sm: 'row' }}
                    gap={1.5}
                    sx={{ mt: 2 }}
                  >
                    <Button
                      variant="contained"
                      href={liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      endIcon={<OpenInNewRounded />}
                      sx={{
                        bgcolor: '#22c55e',
                        color: '#052e16',
                        fontWeight: 750,
                        textTransform: 'none',
                        borderRadius: 2,
                        px: 3,
                        py: 1.2,
                        '&:hover': {
                          bgcolor: '#4ade80',
                        },
                      }}
                    >
                      View Live Website
                    </Button>

                    <Button
                      variant="outlined"
                      startIcon={<ContentCopyRounded />}
                      onClick={() => {
                        void copyUrl();
                      }}
                      sx={{
                        color: colors.text,
                        borderColor: '#334155',
                        textTransform: 'none',
                        borderRadius: 2,
                      }}
                    >
                      {copyResult?.id === build.id &&
                      copyResult.ok
                        ? 'Copied!'
                        : 'Copy URL'}
                    </Button>
                  </Stack>

                  {copyResult?.id === build.id &&
                    !copyResult.ok && (
                      <Typography
                        variant="caption"
                        color="#fca5a5"
                      >
                        Copy failed. Select the URL to copy
                        manually.
                      </Typography>
                    )}

                  <Typography
                    variant="caption"
                    sx={{
                      display: 'block',
                      color: colors.muted,
                      mt: 2,
                    }}
                  >
                    This URL opens the current published
                    version, not a historical snapshot.
                  </Typography>
                </Box>
              ) : build.status === 'success' ? (
                <Alert severity="info">
                  Build completed. Cloud publishing has not
                  been confirmed for this deployment.
                </Alert>
              ) : null}
            </Stack>
          )}
        </Paper>
      )}

      {/* Deployment history */}

      {showHistory && (
        <Paper sx={panel}>
          <Stack
            direction="row"
            alignItems="center"
            spacing={1.5}
            sx={{ mb: 3 }}
          >
            <Box
              sx={{
                p: 1.3,
                bgcolor: '#2563eb20',
                borderRadius: 3,
                display: 'flex',
              }}
            >
              <HistoryRounded
                sx={{ color: '#60a5fa' }}
              />
            </Box>

            <Box>
              <Typography
                variant="h6"
                fontWeight={750}
              >
                Deployment History
              </Typography>

              <Typography
                variant="caption"
                color={colors.muted}
              >
                Your latest 50 tracked deployments.
              </Typography>
            </Box>
          </Stack>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: 'repeat(2, minmax(0, 1fr))',
                md: 'repeat(3, minmax(0, 1fr))',
              },
              gap: 1.5,
              mb: 3,
            }}
          >
            <Metric
              label="Tracked deployments"
              value={rows.length}
              icon={AccountTreeRounded}
            />

            <Metric
              label="Successful"
              value={
                rows.filter((row) =>
                  isSuccess(row.status)
                ).length
              }
              icon={CheckCircleRounded}
              color="#4ade80"
            />

            <Metric
              label="Failed / unstable"
              value={
                rows.filter((row) =>
                  isFailed(row.status)
                ).length
              }
              icon={ErrorRounded}
              color="#f87171"
            />
          </Box>

          <TableContainer
            sx={{
              border: `1px solid ${colors.border}`,
              borderRadius: 3,
            }}
          >
            <Table size="small">
              <TableHead>
                <TableRow sx={{ bgcolor: '#0b1120' }}>
                  {[
                    'Deployment',
                    'Commit',
                    'Build',
                    'Status',
                    'Created',
                    'Details',
                  ].map((label) => (
                    <TableCell
                      key={label}
                      sx={{
                        ...cell,
                        fontSize: 11,
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: 0.5,
                        color: colors.muted,
                      }}
                    >
                      {label}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>

              <TableBody>
                {rows.map((row) => (
                  <TableRow
                    key={row.id}
                    hover
                    selected={row.id === current}
                    sx={{
                      '&:hover': {
                        bgcolor: '#1e293b',
                      },
                    }}
                  >
                    <TableCell sx={cell}>
                      <Typography
                        variant="body2"
                        fontWeight={700}
                      >
                        #{row.id}
                      </Typography>
                    </TableCell>

                    <TableCell sx={cell}>
                      <Box
                        component="span"
                        sx={{
                          fontFamily: 'monospace',
                          color: '#93c5fd',
                          bgcolor: '#2563eb15',
                          px: 1,
                          py: 0.5,
                          borderRadius: 1,
                        }}
                      >
                        {row.commit_sha?.slice(0, 7) || '—'}
                      </Box>
                    </TableCell>

                    <TableCell sx={cell}>
                      {row.build_number
                        ? `#${row.build_number}`
                        : '—'}
                    </TableCell>

                    <TableCell sx={cell}>
                      <Status value={row.status} />
                    </TableCell>

                    <TableCell
                      sx={{
                        ...cell,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {date(row.created_at)}
                    </TableCell>

                    <TableCell sx={cell}>
                      <Button
                        size="small"
                        endIcon={<ArrowForwardRounded />}
                        onClick={() => {
                          onSelect(row.id);
                          onOpenPipeline();
                        }}
                        sx={{
                          textTransform: 'none',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}

                {!rows.length && (
                  <TableRow>
                    <TableCell
                      colSpan={6}
                      sx={{
                        ...cell,
                        textAlign: 'center',
                        py: 5,
                      }}
                    >
                      {loading
                        ? 'Loading…'
                        : 'No deployment records found.'}
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      )}
    </Stack>
  );
}

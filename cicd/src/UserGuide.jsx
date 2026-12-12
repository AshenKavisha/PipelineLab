
import { useEffect, useRef, useState } from 'react';

import {
  Box,
  Button,
  Dialog,
  DialogContent,
  IconButton,
  Paper,
  Stack,
  Typography,
  LinearProgress,
} from '@mui/material';

import CloseIcon from '@mui/icons-material/CloseRounded';
import MinimizeIcon from '@mui/icons-material/RemoveRounded';
import SchoolIcon from '@mui/icons-material/SchoolRounded';
import ArrowIcon from '@mui/icons-material/ArrowForwardRounded';
import ReplayIcon from '@mui/icons-material/ReplayRounded';

const topics = [
  {
    question: 'How do I create a website?',
    answer:
      'Creating a website is super easy! Open the Website Editor and choose Visual Editor or Code Editor. Customize your website, apply your changes and click Save Draft. 🎨',
    section: 1,
    action: 'Open Website Editor',
  },
  {
    question: 'How do I deploy my website?',
    answer:
      'Ready to go live? Apply your editor changes and click Save & Deploy. Your website will be committed to GitHub and processed by Jenkins. Follow the Pipeline section to see what happens next! 🚀',
    section: 1,
    action: 'Go to Website Editor',
  },
  {
    question: 'What is CI/CD?',
    answer:
      'CI/CD stands for Continuous Integration and Continuous Delivery or Deployment. It automates the journey from source code to a running application. PipelineLab lets you experience a real deployment workflow!',
    section: 2,
    action: 'Explore Pipeline',
  },
  {
    question: 'What is GitHub?',
    answer:
      'Think of GitHub as a home for your code. It stores files and tracks changes using Git commits. Every time you deploy, PipelineLab creates a commit containing your website files. 💻',
    logo: 'github',
  },
  {
    question: 'What is Jenkins?',
    answer:
      'Jenkins is our automation buddy! It checks out your website files, validates them, packages them, archives the artifacts and publishes your website to the cloud. You can watch each stage in the Pipeline section.',
    logo: 'jenkins',
    section: 2,
    action: 'Watch the Pipeline',
  },
  {
    question: 'What is SonarQube?',
    answer:
      'SonarQube is like a detective for source code. 🔍 It helps identify reliability, maintainability and security-related issues. It checks the PipelineLab application itself, not every personal website deployment.',
    logo: 'sonarqube',
  },
  {
    question: 'What is Docker?',
    answer:
      'Docker packages an application and its dependencies into containers. PipelineLab uses Docker to run its own frontend, backend and database services consistently. Your personal website uses shared static hosting instead. 📦',
    logo: 'docker',
  },
  {
    question: 'What is Oracle Cloud?',
    answer:
      'Oracle Cloud provides the server where PipelineLab and your published website are hosted. Once your publishing stage succeeds, you can open your own public HTTPS website! ☁️',
    logo: 'oracle',
  },
  {
    question: 'What is PostgreSQL?',
    answer:
      'PostgreSQL is our database. It stores your account information, saved website workspace and deployment history so your work can be retrieved later.',
    logo: 'postgresql',
  },
  {
    question: 'Where is my live website?',
    answer:
      'Open Pipeline and select a successful production deployment. When cloud publishing is confirmed, you will see View Live Website and Copy URL buttons. Your URL opens the latest published version. 🌍',
    section: 2,
    action: 'Open Pipeline',
  },
  {
    question: 'Why is my deployment waiting?',
    answer:
      'Jenkins and the deployment worker need to be online to process new deployments. Your request may also be waiting in a queue. Check the Pipeline section for its latest status.',
    section: 2,
    action: 'Check Deployment',
  },
  {
    question: 'Where is my deployment history?',
    answer:
      'Visit Deployments to explore your latest deployment records, Git commits, Jenkins build numbers and execution results. Select View to inspect a particular deployment.',
    section: 3,
    action: 'View Deployments',
  },
];

const tour = [
  {
    title: 'Hey! I’m Pip! 👋',
    text: 'Welcome to PipelineLab! I am your little DevOps buddy. Let me show you how to build and publish your first website.',
  },
  {
    title: 'Create something awesome 🎨',
    text: 'Use the Website Editor to design your website visually or write HTML and CSS. Apply your changes before saving.',
  },
  {
    title: 'Save and launch 🚀',
    text: 'Save Draft stores your work. Save & Deploy saves your website and requests a real CI/CD deployment.',
  },
  {
    title: 'Meet the automation team',
    text: 'GitHub stores your website files. Jenkins executes your deployment pipeline. SonarQube analyzes the PipelineLab application code.',
  },
  {
    title: 'Watch your website go live 🌍',
    text: 'Follow the Pipeline section. When cloud publishing succeeds, you can open your own public website.',
  },
  {
    title: 'Let’s get started! 💙',
    text: 'I will be right here whenever you need help. Tap my floating icon or find User Guide in the sidebar.',
  },
];

function Mascot({ size = 48, animated = false }) {
  const [failed, setFailed] = useState(false);

  return (
    <Box
      sx={{
        width: size,
        height: size,
        flexShrink: 0,
        display: 'grid',
        placeItems: 'center',
        '@keyframes pipFloat': {
          '0%, 100%': {
            transform: 'translateY(0)',
          },
          '50%': {
            transform: 'translateY(-7px)',
          },
        },
        animation: animated
          ? 'pipFloat 3s ease-in-out infinite'
          : 'none',
        '@media (prefers-reduced-motion: reduce)': {
          animation: 'none',
        },
      }}
    >
      {failed ? (
        <Typography sx={{ fontSize: size * 0.7 }}>
          🤖
        </Typography>
      ) : (
        <Box
          component="img"
          src="/images/pip.png"
          alt="Pip robot mascot"
          onError={() => setFailed(true)}
          sx={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
          }}
        />
      )}
    </Box>
  );
}

function readPreference(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writePreference(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // The guide remains usable without persistent storage.
  }
}

export default function UserGuide({
  userId,
  openRequest,
  onNavigate,
}) {
  const storageKey = `pipelinelab-guide-${userId}`;

  const [showTour, setShowTour] = useState(
    () => readPreference(`${storageKey}-seen`) !== 'yes'
  );

  const [floating, setFloating] = useState(
    () => readPreference(`${storageKey}-hidden`) !== 'yes'
  );

  const [opened, setOpened] = useState(false);
  const [step, setStep] = useState(0);
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState([]);

  const [lastRequest, setLastRequest] = useState(openRequest);
  const bottomRef = useRef(null);
  const timerRef = useRef(null);

  // Open the guide when selected from the sidebar.
  const menuRequested =
    openRequest !== lastRequest;

  const chatVisible =
    !showTour && (opened || menuRequested);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
    });
  }, [messages, typing, chatVisible]);

  useEffect(() => {
    return () => clearTimeout(timerRef.current);
  }, []);

  function finishTour() {
    writePreference(`${storageKey}-seen`, 'yes');
    setShowTour(false);
  }

  function hideGuide() {
    setLastRequest(openRequest);
    setOpened(false);
    setFloating(false);

    writePreference(`${storageKey}-hidden`, 'yes');
  }

  function minimizeGuide() {
    setLastRequest(openRequest);
    setOpened(false);
    setFloating(true);

    writePreference(`${storageKey}-hidden`, 'no');
  }

  function askQuestion(topic) {
    if (typing) return;

    setMessages((previous) => [
      ...previous,
      {
        role: 'user',
        text: topic.question,
      },
    ]);

    setTyping(true);

    timerRef.current = setTimeout(() => {
      setMessages((previous) => [
        ...previous,
        {
          role: 'bot',
          text: topic.answer,
          logo: topic.logo,
          section: topic.section,
          action: topic.action,
        },
      ]);

      setTyping(false);
    }, 850);
  }

  function restartChat() {
    clearTimeout(timerRef.current);
    setMessages([]);
    setTyping(false);
  }

  function restartTour() {
    setLastRequest(openRequest);
    setOpened(false);
    setStep(0);
    setShowTour(true);
  }

  function navigate(section) {
    onNavigate(section);
    minimizeGuide();
  }

  return (
    <>
      {/* First-time onboarding popup */}

      <Dialog
        open={showTour}
        onClose={finishTour}
        maxWidth="xs"
        fullWidth
        PaperProps={{
          sx: {
            bgcolor: '#111827',
            color: '#e2e8f0',
            border: '1px solid #334155',
            borderRadius: 5,
            backgroundImage: 'none',
          },
        }}
      >
        <DialogContent sx={{ p: 3 }}>
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
          >
            <Typography
              variant="caption"
              color="#93c5fd"
              fontWeight={700}
            >
              PIPELINELAB GUIDE
            </Typography>

            <IconButton
              onClick={finishTour}
              aria-label="Close welcome tour"
              sx={{ color: '#94a3b8' }}
            >
              <CloseIcon />
            </IconButton>
          </Stack>

          <LinearProgress
            variant="determinate"
            value={((step + 1) / tour.length) * 100}
            sx={{
              mt: 1,
              height: 5,
              borderRadius: 10,
              bgcolor: '#263247',
            }}
          />

          <Stack
            alignItems="center"
            spacing={2}
            sx={{ py: 3, textAlign: 'center' }}
          >
            <Mascot size={160} animated />

            <Typography variant="h5" fontWeight={800}>
              {tour[step].title}
            </Typography>

            <Typography
              variant="body2"
              sx={{
                color: '#94a3b8',
                lineHeight: 1.8,
              }}
            >
              {tour[step].text}
            </Typography>

            <Typography
              variant="caption"
              color="#64748b"
            >
              Step {step + 1} of {tour.length}
            </Typography>
          </Stack>

          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            gap={1}
          >
            <Button
              onClick={finishTour}
              sx={{ color: '#94a3b8' }}
            >
              Skip
            </Button>

            <Stack direction="row" spacing={1}>
              <Button
                disabled={step === 0}
                onClick={() => setStep((v) => v - 1)}
                sx={{ color: '#cbd5e1' }}
              >
                Back
              </Button>

              <Button
                variant="contained"
                endIcon={<ArrowIcon />}
                onClick={() => {
                  if (step === tour.length - 1) {
                    finishTour();
                  } else {
                    setStep((v) => v + 1);
                  }
                }}
                sx={{
                  borderRadius: 3,
                  textTransform: 'none',
                }}
              >
                {step === tour.length - 1
                  ? 'Get started'
                  : 'Next'}
              </Button>
            </Stack>
          </Stack>
        </DialogContent>
      </Dialog>

      {/* Floating robot launcher */}

      {!showTour && floating && !chatVisible && (
        <Box
          sx={{
            position: 'fixed',
            right: { xs: 12, md: 24 },
            bottom: { xs: 12, md: 24 },
            zIndex: 1200,
          }}
        >
          <IconButton
            onClick={hideGuide}
            aria-label="Hide floating guide"
            size="small"
            sx={{
              position: 'absolute',
              right: 0,
              top: -5,
              zIndex: 1,
              bgcolor: '#1e293b',
              color: '#cbd5e1',
              border: '1px solid #475569',
              '&:hover': {
                bgcolor: '#334155',
              },
            }}
          >
            <CloseIcon sx={{ fontSize: 15 }} />
          </IconButton>

          <Box
            component="button"
            type="button"
            aria-label="Chat with Pip"
            onClick={() => setOpened(true)}
            sx={{
              border: 'none',
              bgcolor: 'transparent',
              color: '#e2e8f0',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              p: 0,
              fontFamily: 'inherit',
            }}
          >
            <Mascot size={95} animated />

            <Box
              sx={{
                px: 2,
                py: 0.7,
                bgcolor: '#2563eb',
                borderRadius: 10,
                fontSize: 11,
                fontWeight: 700,
                boxShadow: '0 4px 20px #2563eb50',
              }}
            >
              Ask Pip ✨
            </Box>
          </Box>
        </Box>
      )}

      {/* Chat assistant */}

      {chatVisible && (
        <Paper
          role="region"
          aria-label="Pip learning assistant"
          elevation={16}
          sx={{
            position: 'fixed',
            right: { xs: 12, md: 24 },
            bottom: { xs: 12, md: 24 },
            width: {
              xs: 'calc(100vw - 24px)',
              sm: 380,
            },
            height: 560,
            maxHeight: 'calc(100dvh - 24px)',
            zIndex: 1200,
            borderRadius: 5,
            overflow: 'hidden',
            bgcolor: '#0f172a',
            color: '#e2e8f0',
            border: '1px solid #334155',
            backgroundImage: 'none',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* Chat header */}

          <Stack
            direction="row"
            alignItems="center"
            spacing={1}
            sx={{
              p: 2,
              background:
                'linear-gradient(135deg, #2563eb, #4338ca)',
            }}
          >
            <Mascot size={54} />

            <Box sx={{ flex: 1 }}>
              <Typography fontWeight={800}>
                Pip ✨
              </Typography>

              <Typography
                variant="caption"
                color="#dbeafe"
              >
                Your DevOps buddy
              </Typography>

              <Stack
                direction="row"
                alignItems="center"
                spacing={0.7}
              >
                <Box
                  sx={{
                    width: 6,
                    height: 6,
                    bgcolor: '#86efac',
                    borderRadius: '50%',
                  }}
                />

                <Typography
                  sx={{
                    fontSize: 10,
                    color: '#dbeafe',
                  }}
                >
                  Ready to help
                </Typography>
              </Stack>
            </Box>

            <IconButton
              onClick={minimizeGuide}
              aria-label="Minimize Pip"
              sx={{ color: 'white' }}
            >
              <MinimizeIcon fontSize="small" />
            </IconButton>

            <IconButton
              onClick={hideGuide}
              aria-label="Move Pip to sidebar"
              sx={{ color: 'white' }}
            >
              <CloseIcon fontSize="small" />
            </IconButton>
          </Stack>

          {/* Conversation */}

          <Box
            sx={{
              flex: 1,
              minHeight: 0,
              overflowY: 'auto',
              p: 2,
              '&::-webkit-scrollbar': {
                width: 5,
              },
              '&::-webkit-scrollbar-thumb': {
                bgcolor: '#334155',
                borderRadius: 5,
              },
            }}
          >
            <Typography
              align="center"
              sx={{
                fontSize: 10,
                color: '#64748b',
                mb: 2,
                letterSpacing: 1,
              }}
            >
              LET'S LEARN TOGETHER
            </Typography>

            <Stack
              direction="row"
              spacing={1}
              alignItems="flex-start"
              sx={{ mb: 2 }}
            >
              <Mascot size={38} />

              <Box
                sx={{
                  bgcolor: '#1e293b',
                  borderRadius: '4px 16px 16px 16px',
                  p: 1.7,
                }}
              >
                <Typography
                  variant="body2"
                  sx={{ lineHeight: 1.7 }}
                >
                  Heyyy! 👋 I'm Pip!
                  <br /><br />
                  Ready to build something awesome?
                  Ask me anything from the topics below.
                  I'll help you understand DevOps! 💙
                </Typography>
              </Box>
            </Stack>

            {messages.map((message, index) => (
              <Stack
                key={index}
                direction="row"
                justifyContent={
                  message.role === 'user'
                    ? 'flex-end'
                    : 'flex-start'
                }
                alignItems="flex-start"
                spacing={1}
                sx={{ mb: 2 }}
              >
                {message.role === 'bot' && (
                  <Mascot size={38} />
                )}

                <Box
                  sx={{
                    maxWidth: '85%',
                    p: 1.6,
                    bgcolor:
                      message.role === 'user'
                        ? '#2563eb'
                        : '#1e293b',
                    borderRadius:
                      message.role === 'user'
                        ? '16px 4px 16px 16px'
                        : '4px 16px 16px 16px',
                  }}
                >
                  {message.logo && (
                    <Box
                      component="img"
                      src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${message.logo}/${message.logo}-original.svg`}
                      alt={`${message.logo} logo`}
                      onError={(event) => {
                        event.currentTarget.style.display =
                          'none';
                      }}
                      sx={{
                        width: 42,
                        height: 42,
                        objectFit: 'contain',
                        mb: 1,
                        filter:
                          message.logo === 'github'
                            ? 'invert(1)'
                            : 'none',
                      }}
                    />
                  )}

                  <Typography
                    variant="body2"
                    sx={{ lineHeight: 1.7 }}
                  >
                    {message.text}
                  </Typography>

                  {message.action && (
                    <Button
                      size="small"
                      endIcon={<ArrowIcon />}
                      onClick={() =>
                        navigate(message.section)
                      }
                      sx={{
                        mt: 1,
                        color: '#93c5fd',
                        textTransform: 'none',
                      }}
                    >
                      {message.action}
                    </Button>
                  )}
                </Box>
              </Stack>
            ))}

            {/* Animated typing dots */}

            {typing && (
              <Stack
                direction="row"
                alignItems="center"
                spacing={1}
                sx={{ mb: 2 }}
              >
                <Mascot size={38} />

                <Stack
                  direction="row"
                  spacing={0.7}
                  role="status"
                  aria-label="Pip is preparing a response"
                  sx={{
                    p: 2,
                    bgcolor: '#1e293b',
                    borderRadius: 3,
                    '@keyframes pipTyping': {
                      '0%, 60%, 100%': {
                        transform: 'translateY(0)',
                        opacity: 0.5,
                      },
                      '30%': {
                        transform: 'translateY(-5px)',
                        opacity: 1,
                      },
                    },
                  }}
                >
                  {[0, 1, 2].map((dot) => (
                    <Box
                      key={dot}
                      sx={{
                        width: 7,
                        height: 7,
                        bgcolor: '#93c5fd',
                        borderRadius: '50%',
                        animation:
                          'pipTyping 1s infinite',
                        animationDelay: `${dot * 0.15}s`,
                        '@media (prefers-reduced-motion: reduce)': {
                          animation: 'none',
                        },
                      }}
                    />
                  ))}
                </Stack>
              </Stack>
            )}

            <Box ref={bottomRef} />
          </Box>

          {/* Selectable questions */}

          <Box
            sx={{
              borderTop: '1px solid #263247',
              p: 1.5,
              bgcolor: '#111827',
            }}
          >
            <Typography
              variant="caption"
              color="#94a3b8"
            >
              Choose a question ✨
            </Typography>

            <Stack
              spacing={0.8}
              sx={{
                maxHeight: 125,
                overflowY: 'auto',
                mt: 1,
              }}
            >
              {topics.map((topic) => (
                <Button
                  key={topic.question}
                  variant="outlined"
                  size="small"
                  disabled={typing}
                  onClick={() => askQuestion(topic)}
                  sx={{
                    justifyContent: 'space-between',
                    textAlign: 'left',
                    textTransform: 'none',
                    borderColor: '#334155',
                    color: '#bfdbfe',
                    borderRadius: 3,
                    fontSize: 11,
                    px: 1.5,
                    py: 0.7,
                    '&:hover': {
                      bgcolor: '#2563eb20',
                      borderColor: '#60a5fa',
                    },
                  }}
                  endIcon={
                    <ArrowIcon sx={{ fontSize: 13 }} />
                  }
                >
                  {topic.question}
                </Button>
              ))}
            </Stack>
          </Box>

          {/* Footer */}

          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            sx={{
              px: 1,
              py: 0.5,
              borderTop: '1px solid #263247',
            }}
          >
            <Button
              size="small"
              startIcon={<SchoolIcon />}
              onClick={restartTour}
              sx={{
                color: '#94a3b8',
                fontSize: 10,
                textTransform: 'none',
              }}
            >
              Guided Tour
            </Button>

            <Button
              size="small"
              startIcon={<ReplayIcon />}
              onClick={restartChat}
              sx={{
                color: '#94a3b8',
                fontSize: 10,
                textTransform: 'none',
              }}
            >
              Reset Chat
            </Button>
          </Stack>
        </Paper>
      )}
    </>
  );
}

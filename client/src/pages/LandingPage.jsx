import { Box, Button, Link, Stack, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import illustration from '../assets/landing-illustration.svg';
import BrandLogo from '../components/BrandLogo';

export default function LandingPage() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: 'background.default',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: { xs: 2, sm: 3, md: 5 },
      }}
    >
      {/* White rounded card */}
      <Box
        sx={{
          width: '100%',
          maxWidth: 1600,
          minHeight: { xs: 'auto', md: 720 },
          bgcolor: 'background.paper',
          borderRadius: { xs: 4, md: 6 },
          boxShadow: '0 30px 80px -40px rgba(13, 11, 38, 0.25)',
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          overflow: 'hidden',
          px: { xs: 4, sm: 6, md: 9 },
          py: { xs: 5, md: 7 },
          gap: { xs: 4, md: 6 },
        }}
      >
        {/* Left column */}
        <Stack
          sx={{
            flex: { xs: '1 1 auto', md: '1 1 54%' },
            minWidth: 0,
          }}
        >
          <BrandLogo fontSize={{ xs: 40, md: 52 }} />

          {/* Heading + paragraph block, pushed below the logo */}
          <Box sx={{ mt: { xs: 5, md: 10 } }}>
            <Typography
              component="h1"
              sx={{
                fontFamily: 'Poppins',
                fontWeight: 700,
                fontSize: { xs: 36, sm: 44, md: 50, lg: 60, xl: 72 },
                lineHeight: { xs: 1.12, xl: '64px' },
                letterSpacing: 0,
                color: 'text.primary',
              }}
            >
              Meet your modern
              <br />
              <Box component="span" sx={{ color: 'primary.main' }}>
                discussion board
              </Box>
            </Typography>

            <Typography
              sx={{
                mt: { xs: 3, md: 4 },
                fontFamily: 'Poppins',
                fontWeight: 400,
                fontSize: { xs: 16, md: 20 },
                lineHeight: 1.6,
                color: 'text.secondary',
                maxWidth: 420,
              }}
            >
              Build a truly branded community, connect with like-minded people
              and grow without any efforts.
            </Typography>
          </Box>

          {/* Button + login link, pinned toward the bottom on desktop */}
          <Box sx={{ mt: { xs: 5, md: 'auto' } }}>
            <Button
              component={RouterLink}
              to="/signup"
              variant="contained"
              disableElevation
              sx={{
                fontFamily: 'Montserrat',
                fontWeight: 600,
                fontSize: 24,
                lineHeight: '32px',
                textTransform: 'none',
                borderRadius: 1,
                px: 5,
                py: 1.25,
              }}
            >
              Join Now
            </Button>

            <Box sx={{ mt: 3 }}>
              <Link
                component={RouterLink}
                to="/login"
                underline="hover"
                sx={{
                  fontFamily: 'Montserrat',
                  fontWeight: 500,
                  fontSize: { xs: 16, md: 20 },
                  color: 'primary.main',
                  opacity: 0.85,
                }}
              >
                Already have an account?
              </Link>
            </Box>
          </Box>
        </Stack>

        {/* Right column — illustration */}
        <Box
          sx={{
            flex: { xs: '1 1 auto', md: '1 1 46%' },
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Box
            component="img"
            src={illustration}
            alt="Person browsing a discussion board"
            sx={{
              width: 'auto',
              maxWidth: '100%',
              height: { xs: 280, sm: 360, md: 560 },
            }}
          />
        </Box>
      </Box>
    </Box>
  );
}

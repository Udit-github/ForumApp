import { Box, Link, Stack, Typography } from '@mui/material';

const TRENDING = [
  'COVID-19',
  'JAVASCRIPT',
  'TECHNEWS',
  'ROC8',
  'REACTJS',
  'NEOGCAMP',
  'CAREER',
];

export default function TrendingPanel() {
  return (
    <Box
      sx={{
        bgcolor: 'background.paper',
        border: '1px solid #efeff2',
        boxShadow: '0 8px 30px -22px rgba(13, 11, 38, 0.35)',
        borderRadius: 2,
        p: 2.5,
      }}
    >
      <Typography
        sx={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 18, mb: 2 }}
      >
        Trending Topic
      </Typography>

      <Stack spacing={2}>
        {TRENDING.map((topic, i) => (
          <Box
            key={topic}
            sx={{ display: 'flex', alignItems: 'center', gap: 1.75 }}
          >
            <Typography
              sx={{
                fontFamily: 'Poppins',
                fontWeight: 600,
                fontSize: 13,
                color: 'text.secondary',
                minWidth: 26,
              }}
            >
              #{i + 1}
            </Typography>
            <Typography
              sx={{
                fontFamily: 'Poppins',
                fontWeight: 600,
                fontSize: 13,
                letterSpacing: '0.5px',
                color: 'text.primary',
                flex: 1,
              }}
            >
              {topic}
            </Typography>
            <Link
              href="#"
              underline="none"
              sx={{
                fontFamily: 'Poppins',
                fontWeight: 600,
                fontSize: 13,
                color: 'primary.main',
              }}
            >
              Follow +
            </Link>
          </Box>
        ))}
      </Stack>
    </Box>
  );
}

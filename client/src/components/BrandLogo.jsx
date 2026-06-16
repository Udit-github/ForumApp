import { Box, Typography } from '@mui/material';

export default function BrandLogo({ fontSize = { xs: 28, md: 30 } }) {
  return (
    <Typography
      component="span"
      sx={{
        fontFamily: 'Poppins',
        fontWeight: 700,
        fontSize,
        lineHeight: 1,
        letterSpacing: '-0.5px',
        userSelect: 'none',
      }}
    >
      <Box component="span" sx={{ color: 'primary.main' }}>
        My
      </Box>
      <Box component="span" sx={{ color: 'text.primary' }}>
        Forum App
      </Box>
    </Typography>
  );
}

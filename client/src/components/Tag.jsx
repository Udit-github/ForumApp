import { Box } from '@mui/material';

export default function Tag({ label }) {
  return (
    <Box
      component="span"
      sx={{
        fontFamily: 'Poppins',
        fontWeight: 600,
        fontSize: 11,
        letterSpacing: '0.5px',
        color: 'primary.main',
        bgcolor: 'rgba(83, 72, 199, 0.1)',
        px: 1.1,
        py: 0.4,
        borderRadius: 1,
      }}
    >
      {label}
    </Box>
  );
}

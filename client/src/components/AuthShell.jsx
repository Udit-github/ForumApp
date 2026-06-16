import { Box } from '@mui/material';
import BrandLogo from './BrandLogo';

// Centered card used by all auth pages (login / signup / reset).
export default function AuthShell({ children }) {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: 'background.default',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 2,
      }}
    >
      <Box
        sx={{
          width: '100%',
          maxWidth: 440,
          bgcolor: 'background.paper',
          borderRadius: 4,
          boxShadow: '0 30px 80px -40px rgba(13, 11, 38, 0.25)',
          p: { xs: 3, sm: 5 },
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
          <BrandLogo fontSize={{ xs: 28, md: 30 }} />
        </Box>
        {children}
      </Box>
    </Box>
  );
}

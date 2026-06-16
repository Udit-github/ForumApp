import { Box } from '@mui/material';
import { Outlet } from 'react-router-dom';
import Navbar, { NAVBAR_HEIGHT } from './Navbar';
import Sidebar from './Sidebar';

export default function AppLayout() {
  return (
    <Box sx={{ bgcolor: '#f7f7f8', minHeight: '100vh' }}>
      <Navbar />

      <Box
        sx={{
          maxWidth: 1440,
          mx: 'auto',
          display: 'flex',
          alignItems: 'flex-start',
          gap: { md: 3, lg: 4.5 },
          px: { xs: 2, md: 4, lg: 6 },
          py: 3.5,
        }}
      >
        {/* Persistent left navigation */}
        <Box
          component="aside"
          sx={{
            display: { xs: 'none', md: 'block' },
            width: 248,
            flexShrink: 0,
            position: 'sticky',
            top: NAVBAR_HEIGHT,
            alignSelf: 'flex-start',
            height: `calc(100vh - ${NAVBAR_HEIGHT}px)`,
          }}
        >
          <Sidebar />
        </Box>

        {/* Page content (feed + right widgets) */}
        <Box
          sx={{
            flex: 1,
            minWidth: 0,
            display: 'flex',
            alignItems: 'flex-start',
            gap: { md: 3, lg: 4.5 },
          }}
        >
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}

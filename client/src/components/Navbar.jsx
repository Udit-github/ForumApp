import { Box } from '@mui/material';
import BrandLogo from './BrandLogo';
import SearchBar from './SearchBar';

export const NAVBAR_HEIGHT = 72;

export default function Navbar() {
  return (
    <Box
      component="header"
      sx={{
        position: 'sticky',
        top: 0,
        zIndex: 1100,
        bgcolor: 'background.paper',
        borderBottom: '1px solid #ededf1',
        boxShadow: '0 2px 12px -8px rgba(13, 11, 38, 0.25)',
      }}
    >
      <Box
        sx={{
          maxWidth: 1440,
          mx: 'auto',
          height: NAVBAR_HEIGHT,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 3,
          px: { xs: 2, md: 4, lg: 6 },
        }}
      >
        <BrandLogo fontSize={{ xs: 22, md: 24 }} />
        <Box
          sx={{
            width: '100%',
            maxWidth: 360,
            display: { xs: 'none', sm: 'block' },
          }}
        >
          <SearchBar />
        </Box>
      </Box>
    </Box>
  );
}

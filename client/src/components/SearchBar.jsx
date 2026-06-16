import { Box, InputBase } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

export default function SearchBar() {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1.25,
        bgcolor: 'background.paper',
        border: '1px solid #e7e7ec',
        borderRadius: 2,
        px: 2,
        py: 1,
      }}
    >
      <SearchIcon sx={{ color: 'text.secondary', fontSize: 22 }} />
      <InputBase
        placeholder="Search Posts, People, anything"
        fullWidth
        sx={{
          fontFamily: 'Poppins',
          fontSize: 14,
          '& input::placeholder': { color: '#9a9aa3', opacity: 1 },
        }}
      />
    </Box>
  );
}

import { useState } from 'react';
import {
  Box,
  Button,
  Dialog,
  IconButton,
  MenuItem,
  Select,
  Typography,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

import hotPostIcon from '../assets/icons/hotpost.svg';
import upvotedComboIcon from '../assets/icons/upvoted-combined.svg';

const FILTER_OPTIONS = [
  'Most Upvoted Posts',
  'Most Recent Posts',
  'Most Commented Posts',
];
const SORT_OPTIONS = ['Hot Posts', 'New Posts', 'Top Posts'];

const fieldSx = {
  bgcolor: '#f0f0f3',
  borderRadius: 1.5,
  fontFamily: 'Poppins',
  fontSize: 15,
  '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
  '& .MuiSelect-select': { display: 'flex', alignItems: 'center', py: 1.75 },
};

function Label({ children }) {
  return (
    <Typography
      sx={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 16, mb: 1 }}
    >
      {children}
    </Typography>
  );
}

export default function FilterPostsModal({ open, onClose }) {
  const [filterBy, setFilterBy] = useState(FILTER_OPTIONS[0]);
  const [sortBy, setSortBy] = useState(SORT_OPTIONS[0]);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      slotProps={{ paper: { sx: { borderRadius: 3, p: { xs: 3, sm: 4 } } } }}
    >
      {/* Header */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          pb: 2,
          mb: 3,
          borderBottom: '1px solid #ededf1',
        }}
      >
        <Typography
          sx={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 26 }}
        >
          Filter Posts
        </Typography>
        <IconButton onClick={onClose} sx={{ color: 'text.primary' }}>
          <CloseIcon />
        </IconButton>
      </Box>

      {/* Filter By */}
      <Label>Filter By</Label>
      <Select
        fullWidth
        value={filterBy}
        onChange={(e) => setFilterBy(e.target.value)}
        sx={{ ...fieldSx, mb: 3.5 }}
        renderValue={(val) => (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            {val === 'Most Upvoted Posts' && (
              <Box component="img" src={upvotedComboIcon} alt="" sx={{ width: 26 }} />
            )}
            {val}
          </Box>
        )}
      >
        {FILTER_OPTIONS.map((o) => (
          <MenuItem key={o} value={o} sx={{ fontFamily: 'Poppins' }}>
            {o}
          </MenuItem>
        ))}
      </Select>

      {/* Sort By */}
      <Label>Sort By</Label>
      <Select
        fullWidth
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value)}
        sx={{ ...fieldSx, mb: 3.5 }}
        renderValue={(val) => (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            {val === 'Hot Posts' && (
              <Box component="img" src={hotPostIcon} alt="" sx={{ width: 18 }} />
            )}
            {val}
          </Box>
        )}
      >
        {SORT_OPTIONS.map((o) => (
          <MenuItem key={o} value={o} sx={{ fontFamily: 'Poppins' }}>
            {o}
          </MenuItem>
        ))}
      </Select>

      {/* Done */}
      <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
        <Button
          variant="contained"
          disableElevation
          onClick={onClose}
          sx={{
            fontFamily: 'Montserrat',
            fontWeight: 600,
            fontSize: 15,
            textTransform: 'none',
            borderRadius: 1.5,
            px: 4,
            py: 1,
          }}
        >
          Done
        </Button>
      </Box>
    </Dialog>
  );
}

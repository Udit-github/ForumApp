import { useState } from 'react';
import {
  Box,
  Button,
  Dialog,
  IconButton,
  InputBase,
  MenuItem,
  Select,
  Typography,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

const TOPICS = [
  'MBA',
  'BUSINESS',
  'BOOTCAMP',
  'TECHNOLOGY',
  'CAREER',
  'JAVASCRIPT',
  'REACTJS',
];

const inputSx = {
  bgcolor: '#f0f0f3',
  borderRadius: 1.5,
  px: 2,
  py: 1.5,
  fontFamily: 'Poppins',
  fontSize: 15,
};

const selectSx = {
  bgcolor: '#f0f0f3',
  borderRadius: 1.5,
  fontFamily: 'Poppins',
  fontSize: 15,
  '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
  '& .MuiSelect-select': { py: 1.75 },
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

export default function NewPostModal({ open, onClose }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [topics, setTopics] = useState([]);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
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
          New Post
        </Typography>
        <IconButton onClick={onClose} sx={{ color: 'text.primary' }}>
          <CloseIcon />
        </IconButton>
      </Box>

      {/* Title */}
      <Label>Post Title</Label>
      <InputBase
        fullWidth
        placeholder="Title of the post"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        sx={{ ...inputSx, mb: 3.5 }}
      />

      {/* Description */}
      <Label>Description</Label>
      <InputBase
        fullWidth
        multiline
        minRows={4}
        placeholder="Write description of the post"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        sx={{ ...inputSx, mb: 3.5, alignItems: 'flex-start' }}
      />

      {/* Topics */}
      <Label>Topics</Label>
      <Select
        fullWidth
        multiple
        displayEmpty
        value={topics}
        onChange={(e) => {
          const v = e.target.value;
          if (v.length <= 3) setTopics(v);
        }}
        sx={{ ...selectSx, mb: 3.5 }}
        renderValue={(selected) =>
          selected.length ? (
            selected.join(', ')
          ) : (
            <Box component="span" sx={{ color: '#9a9aa3' }}>
              Choose 3 topics to tag the post
            </Box>
          )
        }
      >
        {TOPICS.map((t) => (
          <MenuItem key={t} value={t} sx={{ fontFamily: 'Poppins' }}>
            {t}
          </MenuItem>
        ))}
      </Select>

      {/* Post */}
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
          Post
        </Button>
      </Box>
    </Dialog>
  );
}

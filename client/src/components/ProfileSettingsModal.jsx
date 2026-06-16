import { useState } from 'react';
import {
  Box,
  Button,
  Dialog,
  IconButton,
  InputBase,
  Typography,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import SaveOutlinedIcon from '@mui/icons-material/SaveOutlined';

const inputSx = {
  bgcolor: '#f0f0f3',
  borderRadius: 1.5,
  px: 2,
  py: 1.5,
  fontFamily: 'Poppins',
  fontSize: 15,
};

function Label({ children }) {
  return (
    <Typography
      sx={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 16, mb: 1 }}
    >
      {children}{' '}
      <Box component="span" sx={{ color: '#ef4444' }}>
        *
      </Box>
    </Typography>
  );
}

export default function ProfileSettingsModal({ open, onClose }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [bio, setBio] = useState('');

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
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          mb: 3,
        }}
      >
        <Box>
          <Typography
            sx={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 24 }}
          >
            Profile Settings
          </Typography>
          <Typography
            sx={{
              fontFamily: 'Poppins',
              fontSize: 14,
              color: 'text.secondary',
              mt: 0.5,
            }}
          >
            Update your profile information.
          </Typography>
        </Box>
        <IconButton onClick={onClose} sx={{ color: 'text.primary' }}>
          <CloseIcon />
        </IconButton>
      </Box>

      {/* Name */}
      <Label>Name</Label>
      <InputBase
        fullWidth
        placeholder="John Doe"
        value={name}
        onChange={(e) => setName(e.target.value)}
        sx={{ ...inputSx, mb: 3 }}
      />

      {/* Email */}
      <Label>Email</Label>
      <InputBase
        fullWidth
        placeholder="john@example.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        sx={{ ...inputSx, mb: 3 }}
      />

      {/* Bio */}
      <Label>Bio</Label>
      <InputBase
        fullWidth
        multiline
        minRows={4}
        placeholder="Tell us about yourself..."
        value={bio}
        onChange={(e) => setBio(e.target.value)}
        sx={{ ...inputSx, alignItems: 'flex-start' }}
      />
      <Typography
        sx={{
          fontFamily: 'Poppins',
          fontSize: 13,
          color: 'text.secondary',
          mt: 1,
          mb: 3.5,
        }}
      >
        Minimum 10 characters
      </Typography>

      {/* Actions */}
      <Box sx={{ display: 'flex', gap: 1.5 }}>
        <Button
          variant="contained"
          disableElevation
          startIcon={<SaveOutlinedIcon />}
          onClick={onClose}
          sx={{
            fontFamily: 'Montserrat',
            fontWeight: 600,
            fontSize: 15,
            textTransform: 'none',
            borderRadius: 5,
            px: 3,
            py: 1,
          }}
        >
          Save changes
        </Button>
        <Button
          variant="contained"
          disableElevation
          onClick={onClose}
          sx={{
            fontFamily: 'Montserrat',
            fontWeight: 600,
            fontSize: 15,
            textTransform: 'none',
            borderRadius: 5,
            px: 3,
            py: 1,
            bgcolor: '#e9e9ee',
            color: 'text.primary',
            '&:hover': { bgcolor: '#dededf' },
          }}
        >
          Cancel
        </Button>
      </Box>
    </Dialog>
  );
}

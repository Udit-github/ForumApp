import { useState } from 'react';
import {
  Avatar,
  Box,
  Button,
  IconButton,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Stack,
  Typography,
} from '@mui/material';
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom';

import NewPostModal from './NewPostModal';
import ProfileSettingsModal from './ProfileSettingsModal';
import { useAuth } from '../context/AuthContext';
import NotificationsNoneOutlinedIcon from '@mui/icons-material/NotificationsNoneOutlined';
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import LogoutOutlinedIcon from '@mui/icons-material/LogoutOutlined';

import homeIcon from '../assets/icons/home.svg';
import exploreIcon from '../assets/icons/explore.svg';
import bookmarkIcon from '../assets/icons/bookmark.svg';

// Home / Explore / Bookmarks use the provided SVGs.
// Notifications + Profile use MUI icons (provided SVGs were incomplete exports).
// `to` is set only for screens that exist; others are placeholders for now.
const NAV_ITEMS = [
  { label: 'Home', type: 'img', icon: homeIcon, to: '/home' },
  { label: 'Explore', type: 'img', icon: exploreIcon, to: '/explore' },
  { label: 'Bookmarks', type: 'img', icon: bookmarkIcon, to: '/bookmarks' },
  { label: 'Notifications', type: 'mui', icon: NotificationsNoneOutlinedIcon, to: '/notifications' },
  { label: 'Profile', type: 'mui', icon: AccountCircleOutlinedIcon, to: '/profile' },
];

function NavIcon({ item }) {
  if (item.type === 'img') {
    return (
      <Box
        component="img"
        src={item.icon}
        alt=""
        sx={{ width: 24, height: 24, objectFit: 'contain' }}
      />
    );
  }
  const MuiIcon = item.icon;
  return <MuiIcon sx={{ fontSize: 26, color: 'text.primary' }} />;
}

export default function Sidebar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [newPostOpen, setNewPostOpen] = useState(false);
  const [menuAnchor, setMenuAnchor] = useState(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const menuOpen = Boolean(menuAnchor);

  const handleSettings = () => {
    setMenuAnchor(null);
    setSettingsOpen(true);
  };
  const handleLogout = async () => {
    setMenuAnchor(null);
    await logout();
    navigate('/');
  };

  return (
    <Stack sx={{ height: '100%', px: 1, pt: 1 }}>
      {/* Navigation */}
      <Stack spacing={3} sx={{ mb: 3.5 }}>
        {NAV_ITEMS.map((item) => {
          const active = item.to ? pathname === item.to : false;
          const row = (
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 2,
                cursor: 'pointer',
                color: 'text.primary',
                '&:hover': { color: 'primary.main' },
              }}
            >
              <Box sx={{ width: 28, display: 'flex', justifyContent: 'center' }}>
                <NavIcon item={item} />
              </Box>
              <Typography
                sx={{
                  fontFamily: 'Poppins',
                  fontSize: 18,
                  fontWeight: active ? 500 : 400,
                  color: 'text.primary',
                }}
              >
                {item.label}
              </Typography>
            </Box>
          );

          return item.to ? (
            <Box
              key={item.label}
              component={RouterLink}
              to={item.to}
              sx={{ textDecoration: 'none', color: 'inherit' }}
            >
              {row}
            </Box>
          ) : (
            <Box key={item.label}>{row}</Box>
          );
        })}
      </Stack>

      {/* Create New Post */}
      <Button
        variant="contained"
        disableElevation
        fullWidth
        onClick={() => setNewPostOpen(true)}
        sx={{
          fontFamily: 'Montserrat',
          fontWeight: 600,
          fontSize: 15,
          textTransform: 'none',
          borderRadius: 1,
          py: 1.1,
        }}
      >
        Create New Post
      </Button>

      <NewPostModal open={newPostOpen} onClose={() => setNewPostOpen(false)} />

      {/* User card pinned to the bottom */}
      <Box
        sx={{
          mt: 'auto',
          pt: 3.5,
          display: 'flex',
          alignItems: 'center',
          gap: 1.25,
        }}
      >
        <Avatar sx={{ width: 42, height: 42, bgcolor: '#d9d9de' }} />
        <Box sx={{ minWidth: 0 }}>
          <Typography
            sx={{ fontFamily: 'Poppins', fontWeight: 600, fontSize: 14 }}
          >
            {user?.name || 'Avici Adam'}
          </Typography>
          <Typography
            sx={{ fontFamily: 'Poppins', fontSize: 13, color: 'primary.main' }}
          >
            @{user?.username || 'aviciadam'}
          </Typography>
        </Box>
        <IconButton
          size="small"
          onClick={(e) => setMenuAnchor(e.currentTarget)}
          sx={{ ml: 'auto', color: 'text.secondary' }}
        >
          <MoreHorizIcon />
        </IconButton>
      </Box>

      {/* User menu */}
      <Menu
        anchorEl={menuAnchor}
        open={menuOpen}
        onClose={() => setMenuAnchor(null)}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
        transformOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        slotProps={{ paper: { sx: { borderRadius: 2, minWidth: 200, mt: -1 } } }}
      >
        <MenuItem onClick={handleSettings} sx={{ py: 1.25 }}>
          <ListItemIcon sx={{ minWidth: 34 }}>
            <SettingsOutlinedIcon sx={{ fontSize: 20 }} />
          </ListItemIcon>
          <ListItemText
            primaryTypographyProps={{
              sx: { fontFamily: 'Poppins', fontSize: 14 },
            }}
          >
            Profile Settings
          </ListItemText>
        </MenuItem>
        <MenuItem onClick={handleLogout} sx={{ py: 1.25 }}>
          <ListItemIcon sx={{ minWidth: 34 }}>
            <LogoutOutlinedIcon sx={{ fontSize: 20 }} />
          </ListItemIcon>
          <ListItemText
            primaryTypographyProps={{
              sx: { fontFamily: 'Poppins', fontSize: 14 },
            }}
          >
            Logout
          </ListItemText>
        </MenuItem>
      </Menu>

      <ProfileSettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
      />
    </Stack>
  );
}

import { Avatar, Box, IconButton, Typography } from '@mui/material';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import ChatBubbleOutlineOutlinedIcon from '@mui/icons-material/ChatBubbleOutlineOutlined';
import ShareOutlinedIcon from '@mui/icons-material/ShareOutlined';
import TuneOutlinedIcon from '@mui/icons-material/TuneOutlined';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';

export default function Comment({
  name = 'Ashwin Khode',
  handle = '@ashwin4real',
  time = '1m',
  replyTo,
  replyColor = 'primary.main',
  body = 'Interested',
  bordered = false,
  actions = false,
  moreMenu = true,
}) {
  return (
    <Box
      sx={{
        ...(bordered && {
          border: '1px solid #e7e7ec',
          borderRadius: 2,
          p: 2,
        }),
      }}
    >
      <Box sx={{ display: 'flex', gap: 1.25 }}>
        <Avatar
          sx={{ width: 34, height: 34, bgcolor: '#d9d9de', flexShrink: 0 }}
        />
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography
              sx={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 14 }}
            >
              {name}
            </Typography>
            <Typography
              sx={{ fontFamily: 'Poppins', fontSize: 13, color: 'text.secondary' }}
            >
              {handle}
            </Typography>
            <Typography
              sx={{ fontFamily: 'Poppins', fontSize: 13, color: 'text.secondary' }}
            >
              • {time}
            </Typography>
            {moreMenu && (
              <IconButton size="small" sx={{ ml: 'auto', color: 'text.secondary' }}>
                <MoreHorizIcon sx={{ fontSize: 18 }} />
              </IconButton>
            )}
          </Box>

          {replyTo && (
            <Typography
              sx={{ fontFamily: 'Poppins', fontSize: 13, color: 'text.secondary' }}
            >
              Replying to{' '}
              <Box component="span" sx={{ color: replyColor }}>
                {replyTo}
              </Box>
            </Typography>
          )}

          <Typography
            sx={{
              fontFamily: 'Poppins',
              fontSize: 14,
              color: 'text.primary',
              mt: 0.5,
            }}
          >
            {body}
          </Typography>

          {actions && (
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                mt: 1.5,
                color: 'text.secondary',
              }}
            >
              <IconButton size="small" sx={{ color: 'inherit' }}>
                <FavoriteBorderIcon sx={{ fontSize: 20 }} />
              </IconButton>
              <IconButton size="small" sx={{ color: 'inherit' }}>
                <ChatBubbleOutlineOutlinedIcon sx={{ fontSize: 20 }} />
              </IconButton>
              <IconButton size="small" sx={{ color: 'inherit' }}>
                <ShareOutlinedIcon sx={{ fontSize: 20 }} />
              </IconButton>
              <IconButton size="small" sx={{ color: 'inherit' }}>
                <TuneOutlinedIcon sx={{ fontSize: 20, transform: 'rotate(90deg)' }} />
              </IconButton>
            </Box>
          )}
        </Box>
      </Box>
    </Box>
  );
}

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Avatar, Box, Divider, IconButton, Stack, Typography } from '@mui/material';
import ArrowDropUpIcon from '@mui/icons-material/ArrowDropUp';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import ChatBubbleOutlineOutlinedIcon from '@mui/icons-material/ChatBubbleOutlineOutlined';
import ShareOutlinedIcon from '@mui/icons-material/ShareOutlined';
import BookmarkBorderOutlinedIcon from '@mui/icons-material/BookmarkBorderOutlined';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';

import Tag from './Tag';

export default function PostCard({
  author = '@aviciadam',
  time = '1m',
  votes = 300,
  title,
  tags = [],
  body,
  bookmarked = false,
}) {
  const [saved, setSaved] = useState(bookmarked);
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        bgcolor: 'background.paper',
        borderRadius: 2,
        boxShadow: '0 8px 30px -22px rgba(13, 11, 38, 0.35)',
        border: '1px solid #efeff2',
        p: { xs: 2, md: 2.5 },
        display: 'flex',
        gap: { xs: 1.5, md: 2.5 },
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 20px 45px -22px rgba(13, 11, 38, 0.45)',
        },
      }}
    >
      {/* Vote column */}
      <Stack sx={{ alignItems: 'center', pt: 0.5, minWidth: 48 }}>
        <IconButton
          aria-label="upvote"
          sx={{ p: 0.25, color: 'primary.main' }}
        >
          <ArrowDropUpIcon sx={{ fontSize: 52 }} />
        </IconButton>
        <Typography
          sx={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 16, my: -0.75 }}
        >
          {votes}
        </Typography>
        <IconButton
          aria-label="downvote"
          sx={{ p: 0.25, color: '#c7c7cf' }}
        >
          <ArrowDropDownIcon sx={{ fontSize: 52 }} />
        </IconButton>
      </Stack>

      {/* Content */}
      <Box sx={{ flex: 1, minWidth: 0 }}>
        {/* Header */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, mb: 1.25 }}>
          <Avatar sx={{ width: 34, height: 34, bgcolor: '#d9d9de' }} />
          <Typography
            sx={{ fontFamily: 'Poppins', fontSize: 14, color: 'text.primary' }}
          >
            Posted by{' '}
            <Box component="span" sx={{ fontWeight: 700 }}>
              {author}
            </Box>{' '}
            <Box component="span" sx={{ color: 'text.secondary' }}>
              • {time}
            </Box>
          </Typography>
        </Box>

        {/* Title */}
        <Typography
          onClick={() => navigate('/post')}
          sx={{
            fontFamily: 'Poppins',
            fontWeight: 700,
            fontSize: 19,
            mb: 1.25,
            color: 'text.primary',
            cursor: 'pointer',
            width: 'fit-content',
            '&:hover': { color: 'primary.main' },
          }}
        >
          {title}
        </Typography>

        {/* Tags */}
        <Stack direction="row" spacing={1} sx={{ mb: 1.75 }}>
          {tags.map((t) => (
            <Tag key={t} label={t} />
          ))}
        </Stack>

        {/* Body */}
        <Typography
          sx={{
            fontFamily: 'Poppins',
            fontSize: 14,
            lineHeight: 1.7,
            color: 'text.primary',
            whiteSpace: 'pre-line',
            mb: 1.75,
          }}
        >
          {body}
        </Typography>

        <Divider sx={{ mb: 0.5 }} />

        {/* Actions */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <IconButton
            size="small"
            aria-label="comments"
            onClick={() => navigate('/post')}
            sx={{ color: 'text.secondary' }}
          >
            <ChatBubbleOutlineOutlinedIcon sx={{ fontSize: 20 }} />
          </IconButton>
          <IconButton size="small" sx={{ color: 'text.secondary' }}>
            <ShareOutlinedIcon sx={{ fontSize: 20 }} />
          </IconButton>
          <IconButton
            size="small"
            aria-label="bookmark"
            onClick={() => setSaved((s) => !s)}
            sx={{ color: saved ? 'text.primary' : 'text.secondary' }}
          >
            {saved ? (
              <BookmarkIcon sx={{ fontSize: 20 }} />
            ) : (
              <BookmarkBorderOutlinedIcon sx={{ fontSize: 20 }} />
            )}
          </IconButton>
          <IconButton size="small" sx={{ color: 'text.secondary' }}>
            <MoreHorizIcon sx={{ fontSize: 20 }} />
          </IconButton>
        </Box>
      </Box>
    </Box>
  );
}

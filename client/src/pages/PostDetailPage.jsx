import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Avatar,
  Box,
  Button,
  Divider,
  IconButton,
  InputBase,
  Stack,
  Typography,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowDropUpIcon from '@mui/icons-material/ArrowDropUp';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import ChatBubbleOutlineOutlinedIcon from '@mui/icons-material/ChatBubbleOutlineOutlined';
import ShareOutlinedIcon from '@mui/icons-material/ShareOutlined';
import BookmarkBorderOutlinedIcon from '@mui/icons-material/BookmarkBorderOutlined';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';

import Tag from '../components/Tag';
import Comment from '../components/Comment';
import TrendingPanel from '../components/TrendingPanel';
import { SAMPLE_POST } from '../data/samplePost';

export default function PostDetailPage() {
  const navigate = useNavigate();
  const [saved, setSaved] = useState(false);
  const post = SAMPLE_POST;

  return (
    <>
      {/* Center column */}
      <Box component="main" sx={{ flex: 1, minWidth: 0, maxWidth: 740 }}>
        {/* Header */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2.5 }}>
          <IconButton
            size="small"
            onClick={() => navigate(-1)}
            sx={{ color: 'text.primary' }}
          >
            <ArrowBackIcon />
          </IconButton>
          <Typography
            sx={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 24 }}
          >
            Post
          </Typography>
        </Box>

        {/* Post */}
        <Box sx={{ display: 'flex', gap: { xs: 1.5, md: 2.5 } }}>
          {/* Vote column */}
          <Stack sx={{ alignItems: 'center', pt: 0.5, minWidth: 48 }}>
            <IconButton sx={{ p: 0.25, color: 'primary.main' }}>
              <ArrowDropUpIcon sx={{ fontSize: 52 }} />
            </IconButton>
            <Typography
              sx={{
                fontFamily: 'Poppins',
                fontWeight: 700,
                fontSize: 16,
                my: -0.75,
                color: 'primary.main',
              }}
            >
              {post.votes}
            </Typography>
            <IconButton sx={{ p: 0.25, color: '#c7c7cf' }}>
              <ArrowDropDownIcon sx={{ fontSize: 52 }} />
            </IconButton>
          </Stack>

          {/* Content */}
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Box
              sx={{ display: 'flex', alignItems: 'center', gap: 1.25, mb: 1.5 }}
            >
              <Avatar sx={{ width: 34, height: 34, bgcolor: '#d9d9de' }} />
              <Typography sx={{ fontFamily: 'Poppins', fontSize: 14 }}>
                Posted by{' '}
                <Box component="span" sx={{ fontWeight: 700 }}>
                  {post.author}
                </Box>{' '}
                <Box component="span" sx={{ color: 'text.secondary' }}>
                  • {post.time}
                </Box>
              </Typography>
              <IconButton size="small" sx={{ ml: 'auto', color: 'text.secondary' }}>
                <MoreHorizIcon />
              </IconButton>
            </Box>

            <Typography
              sx={{
                fontFamily: 'Poppins',
                fontWeight: 700,
                fontSize: 22,
                mb: 1.25,
              }}
            >
              {post.title}
            </Typography>

            <Stack direction="row" spacing={1} sx={{ mb: 1.75 }}>
              {post.tags.map((t) => (
                <Tag key={t} label={t} />
              ))}
            </Stack>

            <Typography
              sx={{
                fontFamily: 'Poppins',
                fontSize: 14,
                lineHeight: 1.7,
                whiteSpace: 'pre-line',
              }}
            >
              {post.body}
            </Typography>
          </Box>
        </Box>

        {/* Likes */}
        <Divider sx={{ mt: 2.5 }} />
        <Typography sx={{ fontFamily: 'Poppins', fontSize: 14, py: 1.5 }}>
          <Box component="span" sx={{ fontWeight: 700 }}>
            4
          </Box>{' '}
          Likes
        </Typography>
        <Divider />

        {/* Actions */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            py: 1,
            color: 'text.secondary',
          }}
        >
          <IconButton sx={{ color: 'inherit' }}>
            <ChatBubbleOutlineOutlinedIcon />
          </IconButton>
          <IconButton sx={{ color: 'inherit' }}>
            <ShareOutlinedIcon />
          </IconButton>
          <IconButton
            onClick={() => setSaved((s) => !s)}
            sx={{ color: saved ? 'text.primary' : 'inherit' }}
          >
            {saved ? <BookmarkIcon /> : <BookmarkBorderOutlinedIcon />}
          </IconButton>
          <IconButton sx={{ color: 'inherit' }}>
            <MoreVertIcon />
          </IconButton>
        </Box>

        <Divider sx={{ mb: 2.5 }} />

        {/* Reply box */}
        <Box
          sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}
        >
          <Avatar sx={{ width: 40, height: 40, bgcolor: '#d9d9de' }} />
          <InputBase
            placeholder="Comment your reply"
            sx={{
              flex: 1,
              bgcolor: '#f0f0f3',
              borderRadius: 1.5,
              px: 2,
              py: 1.25,
              fontFamily: 'Poppins',
              fontSize: 14,
            }}
          />
          <Button
            variant="contained"
            disableElevation
            sx={{
              fontFamily: 'Montserrat',
              fontWeight: 600,
              fontSize: 15,
              textTransform: 'none',
              borderRadius: 1.5,
              px: 3,
              py: 1.25,
            }}
          >
            Post
          </Button>
        </Box>

        {/* Comments */}
        <Comment replyTo="@aviciadam" body="Interested" actions />
      </Box>

      {/* Right widgets */}
      <Box
        component="aside"
        sx={{ display: { xs: 'none', lg: 'block' }, width: 320, flexShrink: 0 }}
      >
        <TrendingPanel />
      </Box>
    </>
  );
}

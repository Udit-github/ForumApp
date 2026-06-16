import { Avatar, Box, Stack, Typography } from '@mui/material';
import ArrowDropUpIcon from '@mui/icons-material/ArrowDropUp';
import ChatBubbleIcon from '@mui/icons-material/ChatBubble';

import Tag from '../components/Tag';
import Comment from '../components/Comment';
import TrendingPanel from '../components/TrendingPanel';
import { SAMPLE_POST } from '../data/samplePost';

const COMMENT_BADGE = '#34D399';

const cardSx = {
  bgcolor: 'background.paper',
  border: '1px solid #efeff2',
  boxShadow: '0 8px 30px -22px rgba(13, 11, 38, 0.35)',
  borderRadius: 2,
  p: 2.5,
};

function NotifHeader({ badge, action }) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
      <Box
        sx={{ width: 40, display: 'flex', justifyContent: 'center', pt: 0.25 }}
      >
        {badge}
      </Box>
      <Avatar sx={{ width: 40, height: 40, bgcolor: '#d9d9de', flexShrink: 0 }} />
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography
            sx={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 14 }}
          >
            Ashwin Khode
          </Typography>
          <Typography
            sx={{ fontFamily: 'Poppins', fontSize: 13, color: 'text.secondary' }}
          >
            @ashwin4real
          </Typography>
          <Typography
            sx={{ fontFamily: 'Poppins', fontSize: 13, color: 'text.secondary' }}
          >
            • 1m
          </Typography>
        </Box>
        <Typography
          sx={{
            fontFamily: 'Poppins',
            fontSize: 14,
            color: 'text.primary',
            mt: 0.25,
          }}
        >
          {action}
        </Typography>
      </Box>
    </Box>
  );
}

export default function NotificationsPage() {
  const post = SAMPLE_POST;

  return (
    <>
      {/* Center column */}
      <Box component="main" sx={{ flex: 1, minWidth: 0, maxWidth: 740 }}>
        <Typography
          sx={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 24, mb: 2.5 }}
        >
          Notifications
        </Typography>

        <Stack spacing={2.5}>
          {/* Upvote notification */}
          <Box sx={cardSx}>
            <NotifHeader
              badge={
                <ArrowDropUpIcon sx={{ fontSize: 40, color: 'primary.main' }} />
              }
              action="Upvoted your post"
            />
            <Box
              sx={{
                border: '1px solid #e7e7ec',
                borderRadius: 2,
                p: 2.5,
                mt: 1.5,
              }}
            >
              <Typography
                sx={{
                  fontFamily: 'Poppins',
                  fontWeight: 700,
                  fontSize: 20,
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

          {/* Comment notification */}
          <Box sx={cardSx}>
            <NotifHeader
              badge={
                <ChatBubbleIcon sx={{ fontSize: 30, color: COMMENT_BADGE }} />
              }
              action="commented on your post"
            />
            <Box sx={{ mt: 1.5 }}>
              <Comment
                bordered
                replyTo="@aviciadam"
                replyColor="#ef4444"
                body="Interested"
              />
            </Box>
          </Box>
        </Stack>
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

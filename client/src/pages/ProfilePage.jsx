import { Avatar, Box, Button, Link, Stack, Typography } from '@mui/material';

import PostCard from '../components/PostCard';
import TrendingPanel from '../components/TrendingPanel';

const USER = {
  name: 'Avici Adam',
  handle: '@aviciadam',
  bio: "Senior Software Engineer  @Microsoft | Creator of India's biggest programming community Tweets about JavaScript, ReactJS, Career and Startups",
  website: 'aviciadam.com',
  stats: [
    { label: 'Following', value: '0' },
    { label: 'Posts', value: '2k' },
    { label: 'Followers', value: '37.3k' },
  ],
};

const SAMPLE_POST = {
  author: '@aviciadam',
  time: '1m',
  votes: 300,
  title: 'Join InvactHQ for MBA',
  tags: ['MBA', 'BUSINESS', 'BOOTCAMP'],
  body: `Non programmers on my timeline. Attention!
After placing 100+ programmers i in top Indian startups, I am thinking of coming up with a program for business roles as well.
Interested in helping me build this course? Join the telegram group`,
};

function Stat({ value, label }) {
  return (
    <Box sx={{ flex: 1, textAlign: 'center' }}>
      <Typography
        sx={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 22 }}
      >
        {value}
      </Typography>
      <Typography
        sx={{ fontFamily: 'Poppins', fontSize: 16, color: 'text.primary', mt: 0.5 }}
      >
        {label}
      </Typography>
    </Box>
  );
}

export default function ProfilePage() {
  return (
    <>
      {/* Center column */}
      <Box component="main" sx={{ flex: 1, minWidth: 0 }}>
        {/* Profile header */}
        <Stack sx={{ alignItems: 'center', textAlign: 'center' }}>
          <Avatar sx={{ width: 140, height: 140, bgcolor: '#c4c4c4' }} />

          <Typography
            sx={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 24, mt: 2 }}
          >
            {USER.name}
          </Typography>
          <Typography
            sx={{
              fontFamily: 'Poppins',
              fontSize: 17,
              color: 'text.secondary',
              mt: 0.25,
            }}
          >
            {USER.handle}
          </Typography>

          <Button
            variant="outlined"
            sx={{
              mt: 2,
              fontFamily: 'Montserrat',
              fontWeight: 600,
              fontSize: 14,
              textTransform: 'none',
              borderRadius: 1,
              px: 3,
              py: 0.75,
              borderColor: '#d6d6dc',
              color: 'text.primary',
              '&:hover': {
                borderColor: 'primary.main',
                color: 'primary.main',
                bgcolor: 'transparent',
              },
            }}
          >
            Edit Profile
          </Button>

          <Typography
            sx={{
              fontFamily: 'Poppins',
              fontSize: 15,
              color: 'text.primary',
              lineHeight: 1.6,
              mt: 2.5,
              maxWidth: 620,
            }}
          >
            {USER.bio}
          </Typography>
          <Link
            href={`https://${USER.website}`}
            target="_blank"
            rel="noopener"
            underline="hover"
            sx={{
              fontFamily: 'Poppins',
              fontSize: 15,
              color: 'primary.main',
              mt: 1,
            }}
          >
            {USER.website}
          </Link>
        </Stack>

        {/* Stats card */}
        <Box
          sx={{
            mt: 3,
            mx: 'auto',
            maxWidth: 580,
            bgcolor: 'background.paper',
            border: '1px solid #efeff2',
            boxShadow: '0 8px 30px -22px rgba(13, 11, 38, 0.35)',
            borderRadius: 2,
            px: 3,
            py: 2.5,
            display: 'flex',
          }}
        >
          {USER.stats.map((s) => (
            <Stat key={s.label} {...s} />
          ))}
        </Box>

        {/* Your Posts */}
        <Typography
          sx={{
            fontFamily: 'Poppins',
            fontWeight: 700,
            fontSize: 24,
            mt: 4,
            mb: 2.5,
          }}
        >
          Your Posts
        </Typography>

        <Stack spacing={2.5}>
          <PostCard {...SAMPLE_POST} />
          <PostCard {...SAMPLE_POST} />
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

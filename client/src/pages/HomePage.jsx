import { useState } from 'react';
import { Box, IconButton, Stack, Typography } from '@mui/material';
import TuneOutlinedIcon from '@mui/icons-material/TuneOutlined';

import PostCard from '../components/PostCard';
import TrendingPanel from '../components/TrendingPanel';
import FilterPostsModal from '../components/FilterPostsModal';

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

export default function HomePage() {
  const [filterOpen, setFilterOpen] = useState(false);

  return (
    <>
      {/* Center feed */}
      <Box component="main" sx={{ flex: 1, minWidth: 0, maxWidth: 740 }}>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            mb: 2.5,
          }}
        >
          <Typography
            sx={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 24 }}
          >
            Latest Posts
          </Typography>
          <IconButton
            size="small"
            onClick={() => setFilterOpen(true)}
            sx={{ color: '#9a9aa3' }}
          >
            <TuneOutlinedIcon sx={{ fontSize: 20, transform: 'rotate(90deg)' }} />
          </IconButton>
        </Box>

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

      <FilterPostsModal open={filterOpen} onClose={() => setFilterOpen(false)} />
    </>
  );
}

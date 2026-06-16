import { useState } from 'react';
import { Box, Stack, Typography } from '@mui/material';

import PostCard from '../components/PostCard';
import TrendingPanel from '../components/TrendingPanel';
import { SAMPLE_POST } from '../data/samplePost';

const TABS = ['For You', 'Trending', 'Technology', 'Sports', 'News'];

export default function ExplorePage() {
  const [selected, setSelected] = useState('For You');

  return (
    <>
      {/* Center feed */}
      <Box component="main" sx={{ flex: 1, minWidth: 0, maxWidth: 740 }}>
        <Typography
          sx={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 24, mb: 2.5 }}
        >
          Explore
        </Typography>

        {/* Category tabs */}
        <Stack
          direction="row"
          spacing={1.5}
          sx={{ mb: 3, flexWrap: 'wrap', rowGap: 1.5 }}
        >
          {TABS.map((tab) => {
            const active = selected === tab;
            return (
              <Box
                key={tab}
                component="button"
                onClick={() => setSelected(tab)}
                sx={{
                  fontFamily: 'Poppins',
                  fontWeight: 500,
                  fontSize: 14,
                  px: 2.5,
                  py: 1,
                  borderRadius: 1.5,
                  cursor: 'pointer',
                  bgcolor: 'background.paper',
                  border: active ? '1px solid #c4c4cd' : '1px solid #ececef',
                  color: active ? 'text.primary' : '#b3b3bb',
                  transition: 'border-color 0.15s, color 0.15s',
                  '&:hover': { color: active ? 'text.primary' : '#8a8a93' },
                }}
              >
                {tab}
              </Box>
            );
          })}
        </Stack>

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

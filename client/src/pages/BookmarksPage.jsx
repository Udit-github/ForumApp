import { Box, Stack, Typography } from '@mui/material';

import PostCard from '../components/PostCard';
import TrendingPanel from '../components/TrendingPanel';
import { SAMPLE_POST } from '../data/samplePost';

export default function BookmarksPage() {
  return (
    <>
      {/* Center feed */}
      <Box component="main" sx={{ flex: 1, minWidth: 0, maxWidth: 740 }}>
        <Typography
          sx={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 24, mb: 2.5 }}
        >
          Your Bookmarks
        </Typography>

        <Stack spacing={2.5}>
          <PostCard {...SAMPLE_POST} bookmarked />
          <PostCard {...SAMPLE_POST} bookmarked />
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

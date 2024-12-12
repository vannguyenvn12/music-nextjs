import SongDetail from '@/components/song/song-detail';
import { Box, Typography } from '@mui/material';

export default function SongDetailPage() {
  return (
    <Box>
      <Typography color='secondary' sx={{ textAlign: 'center', fontSize: 35 }}>
        Music Name
      </Typography>
      <Box sx={{ display: 'flex', gap: 3 }}>
        <Box sx={{ flex: 1 }}>
          <SongDetail />
        </Box>
        <div style={{ width: 300, height: 150, background: 'red' }}></div>
      </Box>
    </Box>
  );
}

import { Box, Typography } from '@mui/material';
import LyricsIcon from '@mui/icons-material/Lyrics';

export default function PlaylistList() {
  return (
    <Box sx={{ display: 'flex', gap: 2, p: 2, border: '3px solid #fff' }}>
      <LyricsIcon />
      <Typography sx={{ color: '#1ed760' }}>My favorite playlist</Typography>
    </Box>
  );
}

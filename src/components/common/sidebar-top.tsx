'use client';

import { Box, IconButton, Typography } from '@mui/material';
import AddPlaylistButton from '../playlist/add-playlist-button';
import * as Icons from '@mui/icons-material';

export default function SidebarTop() {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        mb: 2,
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <Icons.LibraryMusic />
        <Typography variant='subtitle1'>Your Library</Typography>
      </Box>
      {/* Add Playlist button */}
      <AddPlaylistButton />
      <IconButton color='inherit' size='small'>
        <Icons.ArrowForward />
      </IconButton>
    </Box>
  );
}

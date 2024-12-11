'use client';

import * as Icons from '@mui/icons-material';
import { Box, Drawer, IconButton, Toolbar, Typography } from '@mui/material';
import AddPlaylistButton from '../playlist/add-playlist-button';

const drawerWidth = 240;

export default function Sidebar() {
  return (
    <Drawer
      variant='permanent'
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          boxSizing: 'border-box',
          bgcolor: '#121212',
          color: 'white',
        },
      }}
    >
      <Toolbar />
      <Box sx={{ overflow: 'auto', p: 2 }}>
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
      </Box>
    </Drawer>
  );
}

import { Box, Drawer, Toolbar } from '@mui/material';
import PlaylistList from '../playlist/playlist-list';
import SidebarTop from './sidebar-top';

const drawerWidth = 240;

export default function Sidebar() {
  return (
    <>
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
          {/* Sidebar Top */}
          <SidebarTop />

          {/* Playlist list*/}
          <PlaylistList />
        </Box>
      </Drawer>
    </>
  );
}

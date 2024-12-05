import Header from '@/components/common/Header';
import Sidebar from '@/components/common/Sidebar';
import { Box, CssBaseline, Toolbar, Typography } from '@mui/material';

export default function SpotifyClone() {
  return (
    <Box
      sx={{
        display: 'flex',
        bgcolor: 'black',
        color: 'white',
        minHeight: '100vh',
      }}
    >
      <CssBaseline />

      <Header />
      <Sidebar />

      {/* Main */}
      <Box component='main' sx={{ flexGrow: 1, p: 3 }}>
        <Toolbar />
        <Box sx={{ mb: 4 }}>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              mb: 2,
            }}
          >
            <Typography variant='h5'>Recommend Albums</Typography>
            <Typography variant='body2' sx={{ color: '#fff' }}>
              Show all
            </Typography>
          </Box>
          {/* Main Content */}
          <div>Content here</div>
        </Box>
        <Box
          sx={{
            position: 'fixed',
            bottom: 0,
            left: 0,
            right: 0,
            bgcolor: '#181818',
            p: 2,
          }}
        >
          Play music
        </Box>
      </Box>
    </Box>
  );
}

import Header from '@/components/common/Header';
import Sidebar from '@/components/common/Sidebar';
import { Box, CssBaseline, Toolbar } from '@mui/material';

export default function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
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

      <Box component='main' sx={{ flexGrow: 1, p: 3 }}>
        <Toolbar />

        {/* Main */}
        {children}
      </Box>
    </Box>
  );
}

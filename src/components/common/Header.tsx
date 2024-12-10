import { AppBar, Toolbar } from '@mui/material';
import HeaderToolbar from './header-toolbar';
import HeaderMenu from './header-menu';
import { auth } from '@/libs/auth/auth';

export default async function Header() {
  const session = await auth();

  console.log('check session', session);

  return (
    <AppBar position='fixed' sx={{ bgcolor: '#121212', zIndex: 1000000 }}>
      <Toolbar>
        <HeaderToolbar />
        <HeaderMenu session={session} />
      </Toolbar>
    </AppBar>
  );
}

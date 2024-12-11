import { AppBar, Toolbar } from '@mui/material';
import HeaderToolbar from './header-toolbar';
import HeaderMenu from './header-menu';

export default async function Header() {
  return (
    <AppBar position='fixed' sx={{ bgcolor: '#121212', zIndex: 1000000 }}>
      <Toolbar>
        <HeaderToolbar />
        <HeaderMenu />
      </Toolbar>
    </AppBar>
  );
}

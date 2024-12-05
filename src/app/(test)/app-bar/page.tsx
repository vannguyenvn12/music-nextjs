'use client';

import * as Icons from '@mui/icons-material';
import {
  AppBar,
  Box,
  CssBaseline,
  Drawer,
  IconButton,
  InputBase,
  Toolbar,
  Typography,
  alpha,
  styled,
} from '@mui/material';

const drawerWidth = 240;

const Search = styled('div')(({ theme }) => ({
  position: 'relative',
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.common.white, 0.15),
  '&:hover': {
    backgroundColor: alpha(theme.palette.common.white, 0.25),
  },
  marginRight: theme.spacing(2),
  marginLeft: 0,
  width: '100%',
  [theme.breakpoints.up('sm')]: {
    marginLeft: theme.spacing(3),
    width: 'auto',
  },
  display: 'flex',
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: '100%',
  position: 'absolute',
  pointerEvents: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: 'inherit',
  '& .MuiInputBase-input': {
    padding: theme.spacing(1, 1, 1, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create('width'),
    width: '100%',
    [theme.breakpoints.up('md')]: {
      width: '20ch',
    },
  },
}));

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
      <AppBar
        position='fixed'
        sx={{ bgcolor: '#121212', zIndex: (theme) => theme.zIndex.drawer + 1 }}
      >
        <Toolbar>
          <Icons.Home />
          <Search>
            <SearchIconWrapper>
              <Icons.Search />
            </SearchIconWrapper>
            <StyledInputBase
              placeholder='What do you want to play?'
              inputProps={{ 'aria-label': 'search' }}
            />
          </Search>
          <Box sx={{ flexGrow: 1 }} />
          <IconButton color='inherit'>
            <Icons.NotificationsNone />
          </IconButton>
          <IconButton color='inherit'>
            <Icons.Person />
          </IconButton>
        </Toolbar>
      </AppBar>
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
            <IconButton color='inherit' size='small'>
              <Icons.Add />
            </IconButton>
            <IconButton color='inherit' size='small'>
              <Icons.ArrowForward />
            </IconButton>
          </Box>
        </Box>
      </Drawer>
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

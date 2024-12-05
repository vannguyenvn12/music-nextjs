'use client';

import * as Icons from '@mui/icons-material';

import {
  AppBar,
  Box,
  IconButton,
  InputBase,
  Toolbar,
  alpha,
  styled,
} from '@mui/material';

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

export default function Header() {
  return (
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
  );
}

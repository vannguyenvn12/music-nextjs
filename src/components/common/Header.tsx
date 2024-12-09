'use client';

import * as Icons from '@mui/icons-material';

import {
  AppBar,
  Box,
  IconButton,
  InputBase,
  Menu,
  MenuItem,
  Toolbar,
  alpha,
  styled,
} from '@mui/material';
import { signOut, useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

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
  const { data: session } = useSession();

  const router = useRouter();

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  console.log('check session', session);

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
        <div>
          <IconButton
            color='inherit'
            aria-controls={open ? 'basic-menu' : undefined}
            aria-haspopup='true'
            aria-expanded={open ? 'true' : undefined}
            onClick={handleClick}
          >
            <Icons.Person />
          </IconButton>

          <Menu
            id='basic-menu'
            anchorEl={anchorEl}
            open={open}
            onClose={handleClose}
            MenuListProps={{
              'aria-labelledby': 'basic-button',
            }}
          >
            {session?.user ? (
              <div>
                <MenuItem onClick={handleClose}>My account</MenuItem>
                <MenuItem onClick={() => signOut()}>Logout</MenuItem>
              </div>
            ) : (
              <div>
                <MenuItem onClick={() => router.push('/sign-in')}>
                  Sign In
                </MenuItem>
                <MenuItem onClick={handleClose}>Sign Up</MenuItem>
              </div>
            )}
          </Menu>
        </div>
      </Toolbar>
    </AppBar>
  );
}

'use client';

import { IconButton, Menu, MenuItem } from '@mui/material';
import { signOut, useSession } from 'next-auth/react';
import { useState } from 'react';
import * as Icons from '@mui/icons-material';
import { useRouter } from 'next/navigation';

export default function HeaderMenu() {
  const { data: session } = useSession();

  const router = useRouter();

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  return (
    <>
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
              <MenuItem onClick={() => router.push('/sign-up')}>
                Sign Up
              </MenuItem>
            </div>
          )}
        </Menu>
      </div>
    </>
  );
}

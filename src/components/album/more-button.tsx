'use client';

import { MoreHoriz } from '@mui/icons-material';
import { Button, Popover } from '@mui/material';
import { useState } from 'react';
import AddToPlaylistButton from '../playlist/add-to-playlist-button';
import { ISong } from '@/libs/models/song-model';

export default function MoreButton({
  song,
  type,
}: {
  song: ISong;
  type?: 'add' | 'remove';
}) {
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? 'simple-popover' : undefined;

  return (
    <div>
      <Button
        sx={{ color: '#fff', background: 'transparent' }}
        disableRipple
        onClick={handleClick}
      >
        <MoreHoriz
          sx={{
            opacity: 0,
            '.MuiListItem-root:hover &': {
              opacity: 1,
            },
          }}
        />
      </Button>

      <Popover
        id={id}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'top',
          horizontal: 'left',
        }}
        transformOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
      >
        <AddToPlaylistButton song={song} type={type} />
      </Popover>
    </div>
  );
}

'use client';

import * as Icons from '@mui/icons-material';
import { IconButton } from '@mui/material';
import AddPlaylistModal from './add-playlist-modal';
import { useState } from 'react';

export default function AddPlaylistButton() {
  const [open, setOpen] = useState(false);

  const handleClick = () => {
    setOpen(true);
  };

  return (
    <>
      <IconButton color='inherit' size='small' onClick={handleClick}>
        <Icons.Add />
      </IconButton>

      <AddPlaylistModal open={open} setOpen={setOpen} />
    </>
  );
}

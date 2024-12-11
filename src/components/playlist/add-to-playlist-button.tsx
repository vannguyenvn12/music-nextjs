'use client';

import { MenuItem } from '@mui/material';
import { useState } from 'react';
import AddToPlaylistModal from './add-to-playlist-modal';

export default function AddToPlaylistButton() {
  const [open, setOpen] = useState(false);

  const handleClick = () => {
    setOpen(true);
  };

  return (
    <>
      <MenuItem onClick={handleClick}>Add to playlist</MenuItem>
      <AddToPlaylistModal open={open} setOpen={setOpen} />
    </>
  );
}

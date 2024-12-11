'use client';

import { MenuItem } from '@mui/material';
import { useState } from 'react';
import AddToPlaylistModal from './add-to-playlist-modal';
import { ISong } from '@/libs/models/song-model';

export default function AddToPlaylistButton({ song }: { song: ISong }) {
  const [open, setOpen] = useState(false);

  const handleClick = () => {
    setOpen(true);
  };

  return (
    <>
      <MenuItem onClick={handleClick}>Add to playlist</MenuItem>
      <AddToPlaylistModal open={open} setOpen={setOpen} song={song} />
    </>
  );
}

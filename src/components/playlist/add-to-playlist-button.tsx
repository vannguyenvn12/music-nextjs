'use client';

import { MenuItem } from '@mui/material';
import { useState } from 'react';
import AddToPlaylistModal from './add-to-playlist-modal';
import { ISong } from '@/libs/models/song-model';
import { useParams, useRouter } from 'next/navigation';
import { playlistApi } from '@/apis/playlist-api';
import { useSession } from 'next-auth/react';
import { toast } from 'react-toastify';

export default function AddToPlaylistButton({
  song,
  type = 'add',
}: {
  song: ISong;
  type?: 'add' | 'remove';
}) {
  const params = useParams();
  const router = useRouter();
  const { data: session } = useSession();

  const [open, setOpen] = useState(false);

  const handleClick = async () => {
    if (type === 'remove') {
      if (!session?.accessToken || !params.slug) return;
      // CALL API to delete
      await playlistApi.removeSong(
        { playlistId: params.slug.toString(), songIds: [song._id] },
        session.accessToken
      );

      toast.success('Remove song successfully!');
      router.refresh();
    }

    setOpen(true);
  };

  return (
    <>
      <MenuItem onClick={handleClick}>
        {type === 'add' ? 'Add to playlist' : 'Remove from playlist'}
      </MenuItem>
      {type === 'add' && (
        <AddToPlaylistModal open={open} setOpen={setOpen} song={song} />
      )}
    </>
  );
}

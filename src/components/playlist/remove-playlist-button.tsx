'use client';

import { IconButton } from '@mui/material';
import RemoveIcon from '@mui/icons-material/Remove';
import { usePlaylistContext } from '@/context/playlist-context';
import { playlistApi } from '@/apis/playlist-api';
import { useRouter } from 'next/navigation';

export default function RemovePlaylistButton({
  playlistId,
}: {
  playlistId: string;
}) {
  const { fetchPlaylists, session } = usePlaylistContext();
  const router = useRouter();

  const handleClick = async () => {
    if (!session?.accessToken) return;

    await playlistApi.delete(playlistId, session.accessToken);

    router.push('/');

    await fetchPlaylists();
  };

  if (!session?.accessToken) return null;

  return (
    <IconButton onClick={handleClick}>
      <RemoveIcon />
    </IconButton>
  );
}

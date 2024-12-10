'use client';

import { useAudioContext } from '@/context/audio-context';
import { ISingleAlbum } from '@/libs/models/album-model';
import { PauseCircle, PlayCircle } from '@mui/icons-material';
import { IconButton } from '@mui/material';

interface IPlaySongButtonTopProps {
  album: ISingleAlbum;
}

export default function PlaySongButtonTop({ album }: IPlaySongButtonTopProps) {
  const { isPlaying, setIsPlaying, currentAlbumId } = useAudioContext();

  const handlePlay = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <IconButton
      sx={{
        width: 56,
        height: 56,
        color: '#1ed760',
      }}
      onClick={handlePlay}
    >
      {isPlaying && album._id === currentAlbumId ? (
        <PauseCircle sx={{ fontSize: 56 }} />
      ) : (
        <PlayCircle sx={{ fontSize: 56 }} />
      )}
    </IconButton>
  );
}

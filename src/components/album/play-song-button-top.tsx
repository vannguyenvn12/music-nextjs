'use client';

import { useAudioContext } from '@/context/audio-context';
import { generateAudioUrl } from '@/libs/common/generateUrl';
import { ISingleAlbum } from '@/libs/models/album-model';
import { ISong } from '@/libs/models/song-model';
import { PauseCircle, PlayCircle } from '@mui/icons-material';
import { IconButton } from '@mui/material';
import { useEffect, useState } from 'react';

interface IPlaySongButtonTopProps {
  album: ISingleAlbum;
}

export default function PlaySongButtonTop({ album }: IPlaySongButtonTopProps) {
  const [firstSong, setFirstSong] = useState<ISong>();
  const {
    isPlaying,
    setIsPlaying,
    currentAlbumId,
    setCurrentAlbumId,
    currentSongId,
    setAudio,
    setCurrentSongId,
  } = useAudioContext();

  const handlePlay = () => {
    if (!firstSong) return;

    const audio = generateAudioUrl(firstSong?.audioFile);

    if (currentSongId && album._id === currentAlbumId) {
      setIsPlaying(!isPlaying);
    } else {
      setIsPlaying(true);
      setAudio(audio);
      setCurrentAlbumId(album._id);
      setCurrentSongId(firstSong._id);
    }
  };

  useEffect(() => {
    setFirstSong(album.songs[0]);
  }, []);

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

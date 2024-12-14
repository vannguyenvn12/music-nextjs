'use client';

import { useAudioContext } from '@/context/audio-context';
import { generateAudioUrl } from '@/libs/common/generateUrl';
import { ISingleAlbum } from '@/libs/models/album-model';
import { IPlaylist } from '@/libs/models/playlist-model';
import { ISong } from '@/libs/models/song-model';
import { PauseCircle, PlayCircle } from '@mui/icons-material';
import { IconButton } from '@mui/material';
import { useEffect, useState } from 'react';

interface IPlaySongButtonTopProps {
  item: ISingleAlbum | IPlaylist;
}

export default function PlaySongButtonTop({ item }: IPlaySongButtonTopProps) {
  const [isClicked, setIsClicked] = useState(false);
  const [firstSong, setFirstSong] = useState<ISong>();
  const {
    isPlaying,
    setIsPlaying,
    currentAlbumId,
    setCurrentAlbumId,
    currentSongId,
    setAudio,
    setCurrentSongId,
    songIndex,
    setNumSongsOfAlbum,
  } = useAudioContext();

  const play = (currentSong: ISong) => {
    const audio = generateAudioUrl(currentSong.audioFile);

    if (isPlaying && currentSongId === currentSong._id) {
      setIsPlaying(false);
      setCurrentSongId(undefined);
      setCurrentAlbumId(undefined);
    } else {
      setAudio(audio);
      setIsPlaying(true);
      setCurrentSongId(currentSong._id);
      setCurrentAlbumId(item._id);
    }
  };

  const handlePlay = () => {
    if (!firstSong) return;

    if (currentSongId && item._id === currentAlbumId) {
      setIsPlaying(!isPlaying);
    } else {
      play(firstSong);
      setIsClicked(true);
      setNumSongsOfAlbum(item.songs.length);
    }
  };

  useEffect(() => {
    setFirstSong(item.songs[0]);
  }, []);

  useEffect(() => {
    if (!isClicked) return;
    play(item.songs[songIndex]);
  }, [songIndex]);

  return (
    <IconButton
      sx={{
        width: 56,
        height: 56,
        color: '#1ed760',
      }}
      onClick={handlePlay}
    >
      {isPlaying && item._id === currentAlbumId ? (
        <PauseCircle sx={{ fontSize: 56 }} />
      ) : (
        <PlayCircle sx={{ fontSize: 56 }} />
      )}
    </IconButton>
  );
}

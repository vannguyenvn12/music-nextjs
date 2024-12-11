'use client';

import { useAudioContext } from '@/context/audio-context';
import { generateAudioUrl } from '@/libs/common/generateUrl';
import { ISong } from '@/libs/models/song-model';
import { PlayArrow } from '@mui/icons-material';
import { Button } from '@mui/material';
import PauseIcon from '@mui/icons-material/Pause';
import { ISingleAlbum } from '@/libs/models/album-model';
import { useEffect, useState } from 'react';

interface IPlaySongButtonAlbumProps {
  song: ISong;
  album: ISingleAlbum;
}

export default function PlaySongButtonAlbum({
  song,
  album,
}: IPlaySongButtonAlbumProps) {
  const [isClicked, setIsClicked] = useState(false);

  const {
    setAudio,
    setIsPlaying,
    isPlaying,
    setCurrentSongId,
    currentSongId,
    setCurrentAlbumId,
    currentAlbumId,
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
      setCurrentAlbumId(album._id);
    }
  };

  const handlePlay = () => {
    // Create a audio
    play(song);

    setIsClicked(true);

    setNumSongsOfAlbum(album.songs.length);
  };

  useEffect(() => {
    if (!isClicked) return;
    play(album.songs[songIndex]);
  }, [songIndex]);

  return (
    <Button
      className='play-icon'
      disableRipple
      sx={{ background: 'transparent', color: 'white' }}
      onClick={handlePlay}
    >
      {isPlaying &&
      song._id === currentSongId &&
      album._id === currentAlbumId ? (
        <PauseIcon />
      ) : (
        <PlayArrow />
      )}
    </Button>
  );
}

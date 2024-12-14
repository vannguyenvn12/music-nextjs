'use client';

import { useAudioContext } from '@/context/audio-context';
import { generateAudioUrl } from '@/libs/common/generateUrl';
import { ISong } from '@/libs/models/song-model';
import { PlayArrow } from '@mui/icons-material';
import { Button } from '@mui/material';
import PauseIcon from '@mui/icons-material/Pause';
import { ISingleAlbum } from '@/libs/models/album-model';
import { useEffect, useState } from 'react';
import { IPlaylist } from '@/libs/models/playlist-model';

interface IPlaySongButtonAlbumProps {
  song: ISong;
  item: ISingleAlbum | IPlaylist;
}

export default function PlaySongButtonAlbum({
  song,
  item,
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
      setCurrentAlbumId(item._id);
    }
  };

  const handlePlay = () => {
    // Create a audio
    play(song);

    setIsClicked(true);

    setNumSongsOfAlbum(item.songs.length);
  };

  useEffect(() => {
    if (!isClicked) return;
    play(item.songs[songIndex]);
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
      item._id === currentAlbumId ? (
        <PauseIcon />
      ) : (
        <PlayArrow />
      )}
    </Button>
  );
}

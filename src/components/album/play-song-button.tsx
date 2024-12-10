'use client';

import { Button } from '@mui/material';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import { IAlbum } from '@/libs/models/album-model';
import { songApi } from '@/apis/song-api';
import { generateAudioUrl } from '@/libs/common/generateUrl';
import { useAudioContext } from '@/context/audio-context';

import PauseIcon from '@mui/icons-material/Pause';
import { useEffect, useState } from 'react';
import RequireLoginModal from '../auth/require-login-modal';
import useRequireLogin from '@/libs/hooks/require-login';

export default function PlaySongButton({ album }: { album: IAlbum }) {
  const { open, handleClose, isRequire } = useRequireLogin();

  const [selectedAlbum, setSelectedAlbum] = useState<IAlbum | null>(null);

  const {
    setAudio,
    isPlaying,
    setIsPlaying,
    currentSongId,
    setCurrentSongId,
    currentAlbumId,
    setCurrentAlbumId,
    songIndex,
    setSongIndex,
    setNumSongsOfAlbum,
  } = useAudioContext();

  const play = async (currentSong: string) => {
    if (
      isPlaying &&
      currentSongId === currentSong &&
      currentAlbumId === album._id
    ) {
      setIsPlaying(false);
      setCurrentSongId(undefined);
      setCurrentAlbumId(undefined);
    } else {
      // Fetch API the get a song
      const data = await songApi.get(currentSong);
      const audioUrl = generateAudioUrl(data.data.audioFile);

      setAudio(audioUrl);
      setIsPlaying(true);
      setCurrentSongId(currentSong);
      setCurrentAlbumId(album._id);
    }
  };

  const handlePlay = async () => {
    const isAuthenticated = isRequire();

    if (!isAuthenticated) return;

    setSelectedAlbum(album);
    const firstSong = album.songs[songIndex];

    if (!firstSong) return;
    setNumSongsOfAlbum(album.songs.length);

    if (selectedAlbum?._id !== album._id) setSongIndex(0);

    await play(firstSong);
  };

  useEffect(() => {
    (async () => {
      if (!selectedAlbum) return;
      await play(selectedAlbum.songs[songIndex]);
    })();
  }, [songIndex, selectedAlbum]);

  return (
    <>
      <Button
        variant='contained'
        color='success'
        sx={{ borderRadius: '50%', padding: '14px 4px' }}
        onClick={handlePlay}
      >
        {isPlaying && currentAlbumId === album._id ? (
          <PauseIcon />
        ) : (
          <PlayArrowIcon />
        )}
      </Button>

      <RequireLoginModal open={open} handleClose={handleClose} />
    </>
  );
}

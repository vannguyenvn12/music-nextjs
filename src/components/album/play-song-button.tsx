'use client';

import { Button } from '@mui/material';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import { IAlbum } from '@/libs/models/album-model';
import { songApi } from '@/apis/song-api';
import { generateAudioUrl } from '@/libs/common/generateUrl';
import { useAudioContext } from '@/context/audio-context';

import PauseIcon from '@mui/icons-material/Pause';

export default function PlaySongButton({ album }: { album: IAlbum }) {
  const {
    setAudio,
    isPlaying,
    setIsPlaying,
    currentSongId,
    setCurrentSongId,
    currentAlbumId,
    setCurrentAlbumId,
  } = useAudioContext();

  const handlePlay = async () => {
    const firstSong = album.songs[0];

    if (!firstSong) return;

    if (
      isPlaying &&
      currentSongId === firstSong &&
      currentAlbumId === album._id
    ) {
      setIsPlaying(false);
      setCurrentSongId(undefined);
      setCurrentAlbumId(undefined);
    } else {
      // Fetch API the get a song
      const data = await songApi.get(firstSong);
      const audioUrl = generateAudioUrl(data.data.audioFile);

      setAudio(audioUrl);
      setIsPlaying(true);
      setCurrentSongId(firstSong);
      setCurrentAlbumId(album._id);
    }
  };

  return (
    <Button
      variant='contained'
      color='success'
      sx={{ borderRadius: '50%', padding: '14px 4px' }}
      onClick={handlePlay}
    >
      {isPlaying &&
      currentSongId === album.songs[0] &&
      currentAlbumId === album._id ? (
        <PauseIcon />
      ) : (
        <PlayArrowIcon />
      )}
    </Button>
  );
}

'use client';

import { useAudioContext } from '@/context/audio-context';
import { generateAudioUrl } from '@/libs/common/generateUrl';
import { ISong } from '@/libs/models/song-model';
import { PlayArrow } from '@mui/icons-material';
import { Button } from '@mui/material';
import PauseIcon from '@mui/icons-material/Pause';
import { ISingleAlbum } from '@/libs/models/album-model';

interface IPlaySongButtonAlbumProps {
  song: ISong;
  album: ISingleAlbum;
}

export default function PlaySongButtonAlbum({
  song,
  album,
}: IPlaySongButtonAlbumProps) {
  const {
    setAudio,
    setIsPlaying,
    isPlaying,
    setCurrentSongId,
    currentSongId,
    setCurrentAlbumId,
    currentAlbumId,
  } = useAudioContext();

  const handlePlay = () => {
    // Create a audio
    const audio = generateAudioUrl(song.audioFile);

    if (isPlaying && currentSongId === song._id) {
      setIsPlaying(false);
      setCurrentSongId(undefined);
      setCurrentAlbumId(undefined);
    } else {
      setAudio(audio);
      setIsPlaying(true);
      setCurrentSongId(song._id);
      setCurrentAlbumId(album._id);
    }
  };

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

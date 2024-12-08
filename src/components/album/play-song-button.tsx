'use client';

import { Button } from '@mui/material';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import { IAlbum } from '@/libs/models/album-model';
import { songApi } from '@/apis/song-api';
import { generateAudioUrl } from '@/libs/common/generateUrl';
import { useAudioContext } from '@/context/audio-context';

export default function PlaySongButton({ album }: { album: IAlbum }) {
  const { setAudio } = useAudioContext();

  const handlePlay = async () => {
    const firstSong = album.songs[0];

    if (firstSong) {
      // Fetch API the get a song
      const data = await songApi.get(firstSong);
      const audioUrl = generateAudioUrl(data.data.audioFile);

      setAudio(audioUrl);
    }
  };

  return (
    <Button
      variant='contained'
      color='success'
      sx={{ borderRadius: '50%', padding: '14px 4px' }}
      onClick={handlePlay}
    >
      <PlayArrowIcon />
    </Button>
  );
}

'use client';

import {
  FormControl,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from '@mui/material';
import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import Typography from '@mui/material/Typography';
import SubmitPlaylist from './submit-playlist';
import { useActionState, useEffect, useState } from 'react';
import { playlistApi } from '@/apis/playlist-api';
import { useSession } from 'next-auth/react';
import { IPlaylist } from '@/libs/models/playlist-model';
import { addSong } from '@/actions/playlist/playlist';
import { ISong } from '@/libs/models/song-model';
import { toast } from 'react-toastify';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

interface IAddPlaylistModalProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  song: ISong;
}

export default function AddToPlaylistModal({
  open,
  setOpen,
  song,
}: IAddPlaylistModalProps) {
  const [state, formAction] = useActionState(addSong, { playlistId: [''] });

  const session = useSession();
  const [playlists, setPlaylists] = useState<IPlaylist[]>([]);

  const fetchMyPlaylist = async () => {
    if (!session.data?.accessToken) return;

    const data = await playlistApi.getMyPlaylists(session.data?.accessToken);

    setPlaylists(data.data);
  };

  useEffect(() => {
    fetchMyPlaylist();
  }, []);

  useEffect(() => {
    if (!state) {
      setOpen(false);
      toast.success('Add to playlist successfully!');
    }
  }, [state]);

  return (
    <div>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        aria-labelledby='modal-modal-title'
        aria-describedby='modal-modal-description'
      >
        <Box sx={style}>
          <Typography
            id='modal-modal-title'
            variant='h6'
            component='h2'
            sx={{ mb: 2 }}
          >
            Add to playlist
          </Typography>
          <Box
            component='form'
            action={formAction}
            noValidate
            autoComplete='off'
          >
            <FormControl
              fullWidth
              sx={{ mb: 2 }}
              error={Boolean(state?.playlistId?.[0])}
            >
              <InputLabel id='demo-simple-select-label'>Playlist</InputLabel>
              <Select
                labelId='demo-simple-select-label'
                id='demo-simple-select'
                label='Playlist'
                name='playlistId'
                defaultValue=''
              >
                {playlists.map((playlist) => (
                  <MenuItem key={playlist._id} value={playlist._id}>
                    {playlist.title}
                  </MenuItem>
                ))}
              </Select>
              {state?.playlistId?.[0] && (
                <FormHelperText>{state?.playlistId?.[0]}</FormHelperText>
              )}
            </FormControl>

            <TextField type='hidden' name='songId' value={song._id}></TextField>

            <SubmitPlaylist>Add</SubmitPlaylist>
          </Box>
        </Box>
      </Modal>
    </div>
  );
}

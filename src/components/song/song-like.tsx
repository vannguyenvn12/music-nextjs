'use client';

import { likeSong, unlikeSong } from '@/actions/user/user.action';
import { songApi } from '@/apis/song-api';
import { userApi } from '@/apis/user-api';
import { ISong } from '@/libs/models/song-model';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { Box, Button, IconButton, TextField } from '@mui/material';
import { useSession } from 'next-auth/react';
import { useActionState, useEffect, useState } from 'react';

interface ISongLikeProps {
  song: ISong;
}

export default function SongLike({ song }: ISongLikeProps) {
  const [likeSongState, likeSongFormAction] = useActionState(likeSong, {
    _isSuccess: false,
  });
  const [unlikeSongState, unlikeSongFormAction] = useActionState(unlikeSong, {
    _isSuccess: false,
  });

  const [likeCount, setLikeCount] = useState(0);
  const [isLiked, setIsLiked] = useState(false);

  const { data: session } = useSession();

  const fetchCheckLike = async () => {
    if (!session?.accessToken) return;

    const checkLikeSongData = await userApi.checkLikeSong(
      song._id,
      session.accessToken
    );

    setIsLiked(checkLikeSongData.data);
  };

  const fetchLikeCount = async () => {
    const dataLike = await songApi.getLike(song._id);
    setLikeCount(dataLike.data);
  };

  useEffect(() => {
    fetchLikeCount();
    fetchCheckLike();
  }, []);

  useEffect(() => {
    if (likeSongState?._isSuccess || unlikeSongState?._isSuccess) {
      fetchLikeCount();
      fetchCheckLike();
    }
  }, [likeSongState, unlikeSongState]);

  if (!session?.accessToken) return null;

  return (
    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
      <Box
        component='form'
        action={isLiked ? unlikeSongFormAction : likeSongFormAction}
      >
        <TextField type='hidden' name='songId' value={song._id} />

        <Button
          type='submit'
          variant='outlined'
          color={likeCount ? 'warning' : 'primary'}
        >
          {likeCount ? 'Liked' : 'Like'}
        </Button>
      </Box>

      <IconButton>
        <FavoriteIcon /> <span>{likeCount}</span>
      </IconButton>
    </Box>
  );
}

import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import { Box, Button } from '@mui/material';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import { generateNumber } from '@/libs/common/generateNumber';
import { IAlbum } from '@/libs/models/album-model';

export default function AlbumCard({ album }: { album: IAlbum }) {
  return (
    <Card
      sx={{
        maxWidth: 200,

        '&:hover .play-button': {
          opacity: 1,
        },
      }}
    >
      <Box sx={{ position: 'relative' }}>
        <CardMedia
          component='img'
          height='140'
          image={`https://picsum.photos/id/${generateNumber(1, 200)}/200/300`}
          alt='green iguana'
        />
        <Box
          className='play-button'
          sx={{
            position: 'absolute',
            bottom: 6,
            right: 4,
            opacity: 0,
            transition: 'all .2s ease-in-out',
          }}
        >
          <Button
            variant='contained'
            color='success'
            sx={{ borderRadius: '50%', padding: '14px 4px' }}
          >
            <PlayArrowIcon />
          </Button>
        </Box>
      </Box>
      <CardContent sx={{ background: '#000000ea' }}>
        <Typography
          gutterBottom
          variant='h5'
          component='div'
          sx={{ color: '#fff', fontSize: 20 }}
        >
          {album.title}
        </Typography>
      </CardContent>
    </Card>
  );
}

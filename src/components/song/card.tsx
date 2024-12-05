import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import { Box, Button } from '@mui/material';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';

export default function SongCard() {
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
          image='https://img.freepik.com/free-photo/beautiful-natural-view-landscape_23-2150787996.jpg'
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
          sx={{ color: '#fff' }}
        >
          Lizard
        </Typography>
        <Typography variant='body2' sx={{ color: '#fff' }}>
          Lizards are a
        </Typography>
      </CardContent>
    </Card>
  );
}

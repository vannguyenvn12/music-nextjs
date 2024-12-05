import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';

export default function SongCard() {
  return (
    <Card sx={{ maxWidth: 200 }}>
      <CardActionArea>
        <CardMedia
          component='img'
          height='140'
          image='https://img.freepik.com/free-photo/beautiful-natural-view-landscape_23-2150787996.jpg'
          alt='green iguana'
        />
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
      </CardActionArea>
    </Card>
  );
}

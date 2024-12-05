import { albumApi } from '@/apis/album-api';
import AlbumCard from '@/components/album/card';
import { IAlbum } from '@/libs/models/album-model';
import { Box, Grid2 as Grid, Typography } from '@mui/material';

export default async function HomePage() {
  const data = await albumApi.getAll();

  console.log('check data', data.data);

  // {
  //   Burgundy: [{}, {}],
  //   Tubebackr: [{}]
  // }

  const result: { [key: string]: IAlbum[] } = {};

  for (const item of data.data) {
    if (!result[item.artistName]) {
      result[item.artistName] = [];
      result[item.artistName].push(item);
    } else {
      if (result[item.artistName].length < 6) {
        result[item.artistName].push(item);
      }
    }
  }

  console.log('check result', Object.entries(result));

  return (
    <>
      {Object.entries(result).map(([artistName, songs]) => (
        <Box sx={{ mb: 4 }} key={artistName}>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              mb: 2,
            }}
          >
            <Typography variant='h5'>Albums: {artistName}</Typography>
            <Typography variant='body2' sx={{ color: '#fff' }}>
              Show all
            </Typography>
          </Box>
          <Grid container spacing={2}>
            {songs.map((album) => (
              <Grid size={2} key={album._id}>
                <AlbumCard album={album} />
              </Grid>
            ))}
          </Grid>
        </Box>
      ))}
    </>
  );
}

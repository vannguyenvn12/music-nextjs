import SongCard from '@/components/song/card';
import { Box, Grid2 as Grid, Typography } from '@mui/material';

export default async function HomePage() {
  const res = await fetch(
    `${process.env.BACKEND_URL}/albums/pagination?page=1&limit=6`
  );

  const data = await res.json();

  console.log('check data', data);

  return (
    <Box sx={{ mb: 4 }}>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 2,
        }}
      >
        <Typography variant='h5'>Recommend Albums</Typography>
        <Typography variant='body2' sx={{ color: '#fff' }}>
          Show all
        </Typography>
      </Box>
      <Grid container spacing={2}>
        {data.data.map((song) => (
          <Grid size={2} key={song._id}>
            <SongCard song={song} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

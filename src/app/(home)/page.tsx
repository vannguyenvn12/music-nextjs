import { albumApi } from '@/apis/album-api';
import AlbumCard from '@/components/album/card';
import { Box, Grid2 as Grid, Typography } from '@mui/material';

export default async function HomePage() {
  const data = await albumApi.getAll();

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
        {data.data.map((album) => (
          <Grid size={2} key={album._id}>
            <AlbumCard album={album} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

import SongCard from '@/components/song/card';
import { Box, Grid2 as Grid, Typography } from '@mui/material';

export default function HomePage() {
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
        {[...new Array(6).fill(0)].map((item, index) => (
          <Grid size={2} key={index}>
            <SongCard />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

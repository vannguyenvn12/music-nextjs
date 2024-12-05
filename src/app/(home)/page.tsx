import { Box, Typography } from '@mui/material';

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
      <div>Content here</div>
    </Box>
  );
}

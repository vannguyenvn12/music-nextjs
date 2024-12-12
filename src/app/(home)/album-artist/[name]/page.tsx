import { albumApi } from '@/apis/album-api';
import AlbumCard from '@/components/album/card';
import { Box, Grid2 as Grid } from '@mui/material';

export default async function AlbumPage({
  params,
}: {
  params: Promise<{ name: string }>;
}) {
  const name = (await params).name;
  const data = await albumApi.getAll();

  const filteredAlbum = data.data.filter((album) => album.artistName === name);

  return (
    <>
      <Box sx={{ mb: 4 }}>
        <Grid container spacing={2}>
          {filteredAlbum.map((album) => (
            <Grid size={2} key={album._id}>
              <AlbumCard album={album} />
            </Grid>
          ))}
        </Grid>
      </Box>
    </>
  );
}

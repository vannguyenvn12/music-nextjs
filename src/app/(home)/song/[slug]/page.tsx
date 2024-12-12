import { songApi } from '@/apis/song-api';
import SongDetail from '@/components/song/song-detail';
import SongLike from '@/components/song/song-like';
import { generateAudioUrl, generateImageUrl } from '@/libs/common/generateUrl';
import {
  Avatar,
  Box,
  Button,
  Divider,
  TextField,
  Typography,
} from '@mui/material';
import Image from 'next/image';
import { notFound } from 'next/navigation';

export default async function SongDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const slug = (await params).slug;

  const data = await songApi.getBySlug(slug);

  if (data.statusCode === 404) {
    notFound();
  }

  return (
    <Box>
      <Typography color='secondary' sx={{ textAlign: 'center', fontSize: 35 }}>
        {data.data.title}
      </Typography>
      <Box sx={{ display: 'flex', gap: 3 }}>
        <Box sx={{ flex: 1 }}>
          <SongDetail audio={generateAudioUrl(data.data.audioFile)} />
        </Box>
        {/* <div style={{ width: 300, height: 150, background: 'red' }}></div> */}
        <Image
          src={generateImageUrl(data.data.coverImage)}
          alt='Cover image'
          width={250}
          height={150}
        />
      </Box>

      {/* Song Like */}
      <SongLike song={data.data} />
      {/* Comment */}
      <Divider />
      <Box mt={3}>
        <Box sx={{ display: 'flex' }}>
          <TextField fullWidth />
          <Button>Comment</Button>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center' }} mt={5}>
          <Box>
            <Avatar alt='Remy Sharp' src='/static/images/avatar/1.jpg' />
            <Typography color='primary'>Van Nguyen</Typography>
          </Box>
          <Typography sx={{ ml: 3, flex: 1 }}>
            This song is good, asdasd
          </Typography>
          <Typography>2:30</Typography>
        </Box>
      </Box>
    </Box>
  );
}

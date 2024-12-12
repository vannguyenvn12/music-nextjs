import { commentApi } from '@/apis/comment-api';
import { songApi } from '@/apis/song-api';
import Comment from '@/components/comment/comment';
import SongDetail from '@/components/song/song-detail';
import SongLike from '@/components/song/song-like';
import { generateAudioUrl, generateImageUrl } from '@/libs/common/generateUrl';
import { Box, Divider, Typography } from '@mui/material';
import Image from 'next/image';
import { notFound } from 'next/navigation';

import type { Metadata } from 'next';

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  // read route params
  const slug = (await params).slug;

  // fetch data
  const album = await songApi.getBySlug(slug);

  return {
    title: `${album.data.title} | VMusic`,
  };
}

export default async function SongDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const slug = (await params).slug;

  const data = await songApi.getBySlug(slug);
  const comments = await commentApi.getAll(data.data._id);
  const like = await songApi.getLike(data.data._id);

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
      <SongLike song={data.data} likeCount={like.data} />
      {/* Comment */}
      <Divider />
      <Comment song={data.data} comments={comments.data} />
    </Box>
  );
}

import { albumApi } from '@/apis/album-api';
import MoreButton from '@/components/album/more-button';
import PlaySongButtonAlbum from '@/components/album/play-song-button-album';
import PlaySongButtonTop from '@/components/album/play-song-button-top';
import { convertToMinute } from '@/libs/common/convertToMinute';
import { AccessTime, Add, MoreHoriz } from '@mui/icons-material';
import {
  Box,
  Container,
  IconButton,
  List,
  ListItem,
  Stack,
  Typography,
} from '@mui/material';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  // read route params
  const slug = (await params).slug;

  // fetch data
  const album = await albumApi.get(slug);

  return {
    title: `${album.data.title} | VMusic`,
  };
}

export async function generateStaticParams() {
  const albums = await albumApi.getAll();

  return albums.data.slice(0, 3).map((album) => ({
    slug: album._id,
  }));
}

export default async function AlbumPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const slug = (await params).slug;

  const album = await albumApi.get(slug);

  return (
    <Box sx={{ minHeight: '100vh', py: 4 }}>
      <Container maxWidth='lg'>
        <Stack direction='row' spacing={3} mb={4}>
          <Image
            src='http://localhost:5001/songs/cover-1731693089115-989688604.jpg'
            alt='Placeholder'
            width={232}
            height={232}
          />

          <Box>
            <Typography variant='body2' color='text.secondary'>
              Album
            </Typography>
            <Typography
              variant='h1'
              sx={{
                fontSize: '6rem',
                fontWeight: 'bold',
                letterSpacing: '-0.02em',
                mb: 2,
              }}
            >
              {album.data.title}
            </Typography>
          </Box>
        </Stack>

        <Stack direction='row' spacing={2} alignItems='center' mb={4}>
          {/* Play Top */}
          <PlaySongButtonTop album={album.data} />
          <IconButton>
            <Add />
          </IconButton>
          <IconButton>
            <MoreHoriz />
          </IconButton>
        </Stack>

        <Box>
          <Stack
            direction='row'
            spacing={2}
            sx={{
              px: 2,
              py: 1,
              borderBottom: '1px solid rgba(255,255,255,0.1)',
            }}
          >
            <Typography color='text.secondary' width={40}>
              #
            </Typography>
            <Typography color='text.secondary' flex={1}>
              Title
            </Typography>
            <Typography color='text.secondary' width={40}>
              <AccessTime fontSize='small' />
            </Typography>
          </Stack>
          <List>
            {album.data.songs.map((song, index) => (
              <ListItem
                key={song._id}
                sx={{
                  '&:hover': {
                    bgcolor: 'rgba(255,255,255,0.1)',
                  },
                }}
              >
                <Typography
                  width={40}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    position: 'relative',
                    '& .track-number': {
                      opacity: 1,
                      '.MuiListItem-root:hover &': {
                        opacity: 0,
                      },
                    },
                    '& .play-icon': {
                      position: 'absolute',
                      right: 0,
                      opacity: 0,
                      '.MuiListItem-root:hover &': {
                        opacity: 1,
                      },
                    },
                  }}
                >
                  <span className='track-number'>{index++}</span>
                  {/* Button */}
                  <PlaySongButtonAlbum song={song} album={album.data} />
                </Typography>
                <Box sx={{ flex: 1 }}>
                  <Link
                    href={`/song/${song.slug}`}
                    style={{ color: '#fff', textDecoration: 'none' }}
                  >
                    {song.title}
                  </Link>
                  <Typography>{album.data.artistName}</Typography>
                </Box>
                <Box
                  sx={{
                    width: 100,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'flex-end',
                    gap: 1,
                  }}
                >
                  <Typography>{convertToMinute(song.duration)}</Typography>
                  {/* More Button */}
                  <MoreButton song={song} />
                </Box>
              </ListItem>
            ))}
          </List>
        </Box>
      </Container>
    </Box>
  );
}

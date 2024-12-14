import MoreButton from '@/components/album/more-button';
import PlaySongButtonAlbum from '@/components/album/play-song-button-album';
import PlaySongButtonTop from '@/components/album/play-song-button-top';
import { convertToMinute } from '@/libs/common/convertToMinute';
import { AccessTime, MoreHoriz } from '@mui/icons-material';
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
import { playlistApi } from '@/apis/playlist-api';
import RemovePlaylistButton from '@/components/playlist/remove-playlist-button';

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  // read route params
  const slug = (await params).slug;

  // fetch data
  const playlist = await playlistApi.get(slug);

  return {
    title: `${playlist.data.title} | Playlist VMusic`,
  };
}

export default async function PlaylistPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const slug = (await params).slug;

  const playlist = await playlistApi.get(slug);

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
              {playlist.data.title}
            </Typography>
          </Box>
        </Stack>

        <Stack direction='row' spacing={2} alignItems='center' mb={4}>
          {/* Play Top */}
          <PlaySongButtonTop item={playlist.data} />
          {/* Remove play button */}
          <RemovePlaylistButton playlistId={slug} />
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
            {playlist.data.songs.map((song, index) => (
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
                  <PlaySongButtonAlbum song={song} item={playlist.data} />
                </Typography>
                <Box sx={{ flex: 1 }}>
                  <Link
                    href={`/song/${song.slug}`}
                    style={{ color: '#fff', textDecoration: 'none' }}
                  >
                    {song.title}
                  </Link>
                  <Typography>{playlist.data.creator.name}</Typography>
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
                  <MoreButton song={song} type='remove' />
                </Box>
              </ListItem>
            ))}
          </List>
        </Box>
      </Container>
    </Box>
  );
}

'use client';

import {
  AccessTime,
  Add,
  MoreHoriz,
  PlayArrow,
  PlayCircle,
} from '@mui/icons-material';
import {
  Box,
  Button,
  Container,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Stack,
  Typography,
} from '@mui/material';

const songs = [
  { id: 1, title: 'Ca Khúc Cuối', artist: 'Wxrdie', duration: '3:05' },
  { id: 2, title: 'Thèn Chóa', artist: 'Wxrdie, KayC', duration: '4:04' },
  {
    id: 3,
    title: 'Băng Qua Cầu Giấy',
    artist: 'Wxrdie, RPT JasonDilla',
    duration: '3:26',
  },
  { id: 4, title: 'Đến Thăm Anh Đi', artist: 'Wxrdie', duration: '4:22' },
  { id: 5, title: 'Life Of A Hustler', artist: 'Wxrdie', duration: '3:45' },
];

export default function MusicPlayer() {
  return (
    <Box sx={{ minHeight: '100vh', py: 4 }}>
      <Container maxWidth='lg'>
        <Stack direction='row' spacing={3} mb={4}>
          <Box
            component='img'
            src='/placeholder.svg'
            alt='Album cover'
            sx={{
              width: 232,
              height: 232,
              borderRadius: 2,
            }}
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
              THE WXRDIES
            </Typography>
          </Box>
        </Stack>

        <Stack direction='row' spacing={2} alignItems='center' mb={4}>
          <IconButton
            sx={{
              width: 56,
              height: 56,
              color: '#1ed760',
            }}
          >
            <PlayCircle sx={{ fontSize: 56 }} />
          </IconButton>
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
            {songs.map((song) => (
              <ListItem
                key={song.id}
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
                  <span className='track-number'>{song.id}</span>
                  <Button
                    className='play-icon'
                    disableRipple
                    sx={{ background: 'transparent', color: 'white' }}
                  >
                    <PlayArrow />
                  </Button>
                </Typography>
                <ListItemText
                  primary={song.title}
                  secondary={song.artist}
                  sx={{ flex: 1 }}
                />
                <Box
                  sx={{
                    width: 100,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'flex-end',
                    gap: 1,
                  }}
                >
                  <Typography>{song.duration}</Typography>
                  <MoreHoriz
                    sx={{
                      opacity: 0,
                      '.MuiListItem-root:hover &': {
                        opacity: 1,
                      },
                    }}
                  />
                </Box>
              </ListItem>
            ))}
          </List>
        </Box>
      </Container>
    </Box>
  );
}

import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CssBaseline from '@mui/material/CssBaseline';
import Divider from '@mui/material/Divider';
import FormLabel from '@mui/material/FormLabel';
import FormControl from '@mui/material/FormControl';
import Link from '@mui/material/Link';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';

import GitHubIcon from '@mui/icons-material/GitHub';
import { Card, SignInContainer } from '@/components/auth/StyledAuth';
import {
  signInWithCredentials,
  signInWithGithub,
} from '@/actions/auth/auth.action';
import { auth } from '@/libs/auth/auth';

export default async function SignInPage() {
  const session = await auth();

  console.log('check session on server', session);

  return (
    <>
      <CssBaseline enableColorScheme />
      <SignInContainer direction='column' justifyContent='space-between'>
        <Card variant='outlined'>
          <Typography
            component='h1'
            variant='h4'
            sx={{ width: '100%', fontSize: 'clamp(2rem, 10vw, 2.15rem)' }}
          >
            Sign in
          </Typography>
          <Box
            component='form'
            action={signInWithCredentials}
            noValidate
            sx={{
              display: 'flex',
              flexDirection: 'column',
              width: '100%',
              gap: 2,
            }}
          >
            <FormControl>
              <FormLabel htmlFor='username'>Username</FormLabel>
              <TextField
                id='username'
                name='username'
                placeholder='Your username'
                autoFocus
                required
                fullWidth
                variant='outlined'
              />
            </FormControl>
            <FormControl>
              <FormLabel htmlFor='password'>Password</FormLabel>
              <TextField
                name='password'
                placeholder='••••••'
                type='password'
                id='password'
                autoComplete='current-password'
                autoFocus
                required
                fullWidth
                variant='outlined'
              />
            </FormControl>
            <Button type='submit' fullWidth variant='contained'>
              Sign in
            </Button>
          </Box>
          <Divider>or</Divider>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <form action={signInWithGithub}>
              <Button
                type='submit'
                fullWidth
                variant='outlined'
                startIcon={<GitHubIcon />}
              >
                Sign in with Github
              </Button>
            </form>

            <Typography sx={{ textAlign: 'center' }}>
              Don&apos;t have an account?{' '}
              <Link
                href='/material-ui/getting-started/templates/sign-in/'
                variant='body2'
                sx={{ alignSelf: 'center' }}
              >
                Sign up
              </Link>
            </Typography>
          </Box>
        </Card>
      </SignInContainer>
    </>
  );
}

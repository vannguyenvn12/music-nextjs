import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CssBaseline from '@mui/material/CssBaseline';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';

import { signInWithGithub } from '@/actions/auth/auth.action';
import { Card, SignInContainer } from '@/components/auth/styled-auth';
import GitHubIcon from '@mui/icons-material/GitHub';
import SignUpForm from '@/components/auth/sign-up-form';
import Link from 'next/link';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'VMusic - Sign Up',
};

export default async function SignUpPage() {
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
            Sign up
          </Typography>
          {/* Form */}
          <SignUpForm />
          <Divider>or</Divider>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <form action={signInWithGithub}>
              <Button
                type='submit'
                fullWidth
                variant='outlined'
                startIcon={<GitHubIcon />}
              >
                Sign up with Github
              </Button>
            </form>

            <Typography sx={{ textAlign: 'center' }}>
              Already have an account?{' '}
              <Link href={'/sign-in'} style={{ textDecoration: 'none' }}>
                Sign in
              </Link>
            </Typography>
          </Box>
        </Card>
      </SignInContainer>
    </>
  );
}

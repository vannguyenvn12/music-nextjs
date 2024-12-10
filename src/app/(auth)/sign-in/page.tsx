import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CssBaseline from '@mui/material/CssBaseline';
import Divider from '@mui/material/Divider';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';

import { signInWithGithub } from '@/actions/auth/auth.action';
import { Card, SignInContainer } from '@/components/auth/styled-auth';
import { auth } from '@/libs/auth/auth';
import GitHubIcon from '@mui/icons-material/GitHub';
import SignInForm from '@/components/auth/sign-in-form';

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
          {/* Form */}
          <SignInForm />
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

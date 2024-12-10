'use client';

import { signInWithCredentials } from '@/actions/auth/auth.action';
import { Box, Button, FormControl, FormLabel, TextField } from '@mui/material';
import { useActionState } from 'react';

export default function SignInForm() {
  const [state, formAction] = useActionState(signInWithCredentials, {
    username: [''],
    password: [''],
  });

  console.log('check state', state);

  return (
    <Box
      component='form'
      action={formAction}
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
          error={Boolean(state?.username?.[0])}
          helperText={state?.username?.[0]}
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
          error={Boolean(state?.password?.[0])}
          helperText={state?.password?.[0]}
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
  );
}

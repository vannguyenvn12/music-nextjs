'use client';

import { signUpWithCredentials } from '@/actions/auth/auth.action';
import { Box, FormControl, FormLabel, TextField } from '@mui/material';
import { useActionState } from 'react';
import AuthButton from './auth-button';

export default function SignUpForm() {
  const [state, formAction] = useActionState(signUpWithCredentials, {
    name: [''],
    username: [''],
    password: [''],
  });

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
        <FormLabel htmlFor='name'>Name</FormLabel>
        <TextField
          error={Boolean(state?.name?.[0])}
          helperText={state?.name?.[0]}
          id='name'
          name='name'
          placeholder='Your Name'
          autoFocus
          required
          fullWidth
          variant='outlined'
        />
      </FormControl>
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
      <AuthButton>Sign Up</AuthButton>
    </Box>
  );
}

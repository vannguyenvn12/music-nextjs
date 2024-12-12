'use client';

import { signInWithCredentials } from '@/actions/auth/auth.action';
import {
  Box,
  FormControl,
  FormLabel,
  TextField,
  Typography,
} from '@mui/material';
import { useActionState, useEffect } from 'react';
import AuthButton from './auth-button';

export default function SignInForm() {
  const [state, formAction] = useActionState(signInWithCredentials, {
    _isSuccess: false,
    username: [''],
    password: [''],
    _error: [''],
  });

  useEffect(() => {
    if (state._isSuccess) location.href = '/';
  }, [state]);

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

      {state?._error?.[0] && (
        <Typography color='error'>{state?._error?.[0]}</Typography>
      )}

      <AuthButton>Sign In</AuthButton>
    </Box>
  );
}

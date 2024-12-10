import { object, string } from 'zod';

export const signInSchema = object({
  username: string().min(1, 'Username is required'),
  password: string()
    .min(1, 'Password is required')
    .min(4, 'Password must be more than 4 characters')
    .max(32, 'Password must be less than 32 characters'),
});

export const signUpSchema = object({
  name: string().min(1, 'Name is required'),
  username: string().min(1, 'Username is required'),
  password: string()
    .min(1, 'Password is required')
    .min(4, 'Password must be more than 4 characters')
    .max(32, 'Password must be less than 32 characters'),
});

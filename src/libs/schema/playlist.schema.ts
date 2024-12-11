import { object, string } from 'zod';

export const playlistSchema = object({
  title: string().min(1, 'Title is required'),
  description: string().min(1, 'Description is required'),
});

export const addToPlaylistSchema = object({
  playlistId: string().min(1, 'Playlist is required'),
});

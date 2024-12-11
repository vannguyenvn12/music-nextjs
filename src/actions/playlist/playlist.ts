'use server';

import { playlistApi } from '@/apis/playlist-api';
import { auth } from '@/libs/auth/auth';
import {
  addToPlaylistSchema,
  playlistSchema,
} from '@/libs/schema/playlist.schema';

export async function createPlaylist(prevState: unknown, formData: FormData) {
  const session = await auth();

  const title = formData.get('title');
  const description = formData.get('description');

  const validatedFields = playlistSchema.safeParse({
    title,
    description,
  });

  // Return early if the form data is invalid
  if (!validatedFields.success) {
    const error = validatedFields.error.flatten().fieldErrors;

    return {
      ...error,
      _error: [''],
    };
  }

  if (!session?.accessToken) {
    return {
      title: [''],
      description: [''],
      _error: ['Please login'],
    };
  }

  if (!title || !description || !session?.accessToken) return;

  try {
    await playlistApi.create(
      {
        title: title.toString(),
        description: description.toString(),
      },
      session?.accessToken
    );
  } catch (error: unknown) {
    console.log('error when create the playlist', error);

    return {
      title: [''],
      description: [''],
      _error: ['Something went wrong'],
    };
  }
}

export async function addSong(prevState: unknown, formData: FormData) {
  const session = await auth();

  const playlistId = formData.get('playlistId');
  const songId = formData.get('songId');

  const validatedFields = addToPlaylistSchema.safeParse({
    playlistId,
  });

  if (!validatedFields.success) {
    return validatedFields.error.flatten().fieldErrors;
  }

  if (!playlistId || !songId || !session?.accessToken) return;

  await playlistApi.addSong(
    {
      playlistId: playlistId.toString(),
      songIds: [songId.toString()],
    },
    session.accessToken
  );
}

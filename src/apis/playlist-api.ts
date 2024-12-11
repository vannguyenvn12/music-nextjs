import {
  IPlaylistPayload,
  IPlaylistResponse,
} from '@/libs/models/playlist-model';
import { fetchClient } from './fetchClient';

export const playlistApi = {
  create(data: IPlaylistPayload, accessToken: string) {
    return fetchClient<IPlaylistResponse>(
      'POST',
      '/playlists',
      data,
      accessToken
    );
  },
};

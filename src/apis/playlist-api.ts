import {
  IAddSongToPlaylistPayload,
  IPlaylistPayload,
  IPlaylistResponse,
  IPlaylistsResponse,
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
  getMyPlaylists(accessToken: string) {
    return fetchClient<IPlaylistsResponse>(
      'GET',
      '/playlists/me',
      undefined,
      accessToken
    );
  },
  addSong(data: IAddSongToPlaylistPayload, accessToken: string) {
    return fetchClient<IPlaylistsResponse>(
      'POST',
      `/playlists/${data.playlistId}/songs`,
      {
        songIds: data.songIds,
      },
      accessToken
    );
  },
};

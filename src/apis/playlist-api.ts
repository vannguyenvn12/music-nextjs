import {
  IAddSongToPlaylistPayload,
  IPlaylistPayload,
  IPlaylistResponse,
  IPlaylistsResponse,
} from '@/libs/models/playlist-model';
import { fetchClient } from './fetchClient';

export const playlistApi = {
  create(data: IPlaylistPayload, accessToken: string) {
    return fetchClient<IPlaylistResponse>({
      method: 'POST',
      url: '/playlists',
      data,
      accessToken,
    });
  },
  getMyPlaylists(accessToken: string) {
    return fetchClient<IPlaylistsResponse>({
      method: 'GET',
      url: '/playlists/me',
      accessToken,
    });
  },
  get(id: string) {
    return fetchClient<IPlaylistResponse>({
      method: 'GET',
      url: `/playlists/${id}`,
      next: { tags: ['playlist'] },
    });
  },
  delete(id: string, accessToken: string) {
    return fetchClient<IPlaylistResponse>({
      method: 'DELETE',
      url: `/playlists/${id}`,
      accessToken,
    });
  },
  addSong(data: IAddSongToPlaylistPayload, accessToken: string) {
    return fetchClient<IPlaylistsResponse>({
      method: 'POST',
      url: `/playlists/${data.playlistId}/songs`,
      data: {
        songIds: data.songIds,
      },
      accessToken,
    });
  },
  removeSong(data: IAddSongToPlaylistPayload, accessToken: string) {
    return fetchClient<IPlaylistsResponse>({
      method: 'DELETE',
      url: `/playlists/${data.playlistId}/songs`,
      data: {
        songIds: data.songIds,
      },
      accessToken,
    });
  },
};

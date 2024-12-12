import { IAuthResponse } from '@/libs/models/auth-model';
import { fetchClient } from './fetchClient';
import {
  ICheckLikeSongResponse,
  ILikeSongPayload,
} from '@/libs/models/user-model';

export const userApi = {
  likeSong(data: ILikeSongPayload, accessToken: string) {
    return fetchClient<IAuthResponse>({
      method: 'POST',
      url: '/users/like-song',
      data,
      accessToken,
    });
  },

  unlikeSong(data: ILikeSongPayload, accessToken: string) {
    return fetchClient<IAuthResponse>({
      method: 'POST',
      url: '/users/unlike-song',
      data,
      accessToken,
    });
  },

  checkLikeSong(songId: string, accessToken: string) {
    return fetchClient<ICheckLikeSongResponse>({
      method: 'GET',
      url: `/users/check-like-song?songId=${songId}`,
      accessToken,
      next: { tags: ['isLike'] },
    });
  },
};

import { IAuthResponse } from '@/libs/models/auth-model';
import { fetchClient } from './fetchClient';
import { ILikeSongPayload } from '@/libs/models/user-model';

export const userApi = {
  likeSong(data: ILikeSongPayload, accessToken: string) {
    return fetchClient<IAuthResponse>({
      method: 'POST',
      url: '/users/like-song',
      data,
      accessToken,
    });
  },
};

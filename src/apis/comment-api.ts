import { IAuthResponse } from '@/libs/models/auth-model';
import {
  ICommentPayload,
  ICommentsResponse,
} from '@/libs/models/comment-model';
import { fetchClient } from './fetchClient';

export const commentApi = {
  create(data: ICommentPayload, accessToken: string) {
    return fetchClient<IAuthResponse>({
      method: 'POST',
      url: '/comments',
      data,
      accessToken,
    });
  },

  getAll(songId: string) {
    return fetchClient<ICommentsResponse>({
      method: 'GET',
      url: `/comments/song/${songId}`,
      next: {
        tags: ['comments'],
      },
    });
  },
};

import { ICommentPayload } from '@/libs/models/comment-model';
import { fetchClient } from './fetchClient';
import {
  IAuthCredentialPayload,
  IAuthResponse,
  IAuthSocialPayload,
} from '@/libs/models/auth-model';

export const commentApi = {
  create(data: ICommentPayload, accessToken: string) {
    return fetchClient<IAuthResponse>({
      method: 'POST',
      url: '/comments',
      data,
      accessToken,
    });
  },
};

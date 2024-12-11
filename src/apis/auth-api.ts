import { fetchClient } from './fetchClient';
import {
  IAuthCredentialPayload,
  IAuthResponse,
  IAuthSocialPayload,
} from '@/libs/models/auth-model';

export const authApi = {
  signInSocial(data: IAuthSocialPayload) {
    return fetchClient<IAuthResponse>({
      method: 'POST',
      url: '/auth/sign-in-social',
      data,
    });
  },
  signIn(data: IAuthCredentialPayload) {
    return fetchClient<IAuthResponse>({
      method: 'POST',
      url: '/auth/sign-in',
      data,
    });
  },

  signUp(data: IAuthCredentialPayload) {
    return fetchClient<IAuthResponse>({
      method: 'POST',
      url: '/auth/sign-up',
      data,
    });
  },
};

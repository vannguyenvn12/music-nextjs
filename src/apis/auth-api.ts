import { fetchClient } from './fetchClient';
import {
  IAuthResponse,
  IAuthSocialPayload,
  ISignInCredentialPayload,
} from '@/libs/models/auth-model';

export const authApi = {
  signInSocial(data: IAuthSocialPayload) {
    return fetchClient<IAuthResponse>('POST', '/auth/sign-in-social', data);
  },
  signIn(data: ISignInCredentialPayload) {
    return fetchClient<IAuthResponse>('POST', '/auth/sign-in', data);
  },
};

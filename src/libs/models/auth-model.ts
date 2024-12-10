import { User } from 'next-auth';

export interface IAuthSocialPayload {
  username: string;
  name: string;
  provider: string;
  profilePicture?: string;
}

export interface IAuthCredentialPayload {
  name?: string;
  username: string;
  password: string;
}

export interface IUser {
  name: string;
  username: string;
  role: string;
  profilePicture?: string;

  // Only use for github
  id: string;
  email: string;
  emailVerified: Date | null;
}

export interface IAuthResponse {
  message: string;
  data: {
    accessToken: string;
    user: User;
  };
}

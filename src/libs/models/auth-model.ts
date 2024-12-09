export interface IAuthSocialPayload {
  username: string;
  name: string;
  provider: string;
  profilePicture?: string;
}

export interface IUser {
  name: string;
  username: string;
  role: string;
  profilePicture?: string;
}

export interface IAuthResponse {
  message: string;
  data: {
    accessToken: string;
    user: IUser;
  };
}

export interface ILikeSongPayload {
  songId: string;
}

export interface ICheckLikeSongResponse {
  message: string;
  data: boolean;
}

export interface ILikeCountSongResponse {
  message: string;
  data: number;
}

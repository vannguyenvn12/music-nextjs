export interface ISong {
  _id: string;
  title: string;
  genre: string;
  duration: number;
  audioFile: string;
  coverImage: string;
  releaseDate: string;
  slug: string;
}

export interface ISongResponse {
  statusCode?: number;
  message: string;
  data: ISong;
}

export interface ISongLikeResponse {
  statusCode?: number;
  message: string;
  data: number;
}

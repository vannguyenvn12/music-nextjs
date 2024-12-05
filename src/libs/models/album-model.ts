export interface IAlbum {
  _id: string;
  title: string;
  songs: string[];
  releaseDate: string;
  artistName: string;
  artistBio: string;
}

export interface IAlbumsResponse {
  message: string;
  data: IAlbum[];
}

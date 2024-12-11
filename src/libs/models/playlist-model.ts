import { ISong } from './song-model';

export interface IPlaylist {
  _id: string;
  title: string;
  description: string;
  creator: {
    _id: string;
    username?: string;
    name?: string;
    role?: string;
  };
  songs: ISong[];
  isPublic: boolean;
}

export interface IPlaylistResponse {
  message: string;
  data: IPlaylist;
}

export interface IPlaylistsResponse {
  message: string;
  data: IPlaylist[];
}

export interface IPlaylistPayload {
  title: string;
  description: string;
}

export interface IAddSongToPlaylistPayload {
  playlistId: string;
  songIds: string[];
}

export interface ICommentPayload {
  song: string;
  text: string;
  duration: number;
}

export interface IComment {
  _id: string;
  song: string;
  text: string;
  duration: number;
  createdAt: string;
  updatedAt: string;
  commentById: string;
  commentByUsername: string;
  commentByName: string;
}

export interface ICommentsResponse {
  message: string;
  data: IComment[];
}

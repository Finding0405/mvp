export interface IVideo {
  videoId: string;
  remoteVideoUrl: string;
  videoCoverPic: string;
  videoDescription: string;
  challenge: {
    challengeId: string;
    challengeTitle: string;
  };
  challengeCreator: {
    userId: string;
    userName: string;
    userProfilePic: string;
  };
  comments: IVideoComment[];
}

export interface IGetVideo {
  videoId: String;
  videoUrl: String;
  description: String;
  createdAt: String;
  thumbnailUrl: String;
  viewCount: number;
  createdBy: {
    id: String;
    dob: String;
    profilePicUrl: String;
    userName: String;
    fullName: String;
    userId: String;
    location: {
      longitude: String;
      latitude: String;
    };
    categoryIds: [];
    bio: String;
    createdAt: String;
  };
  voteCount: number;
  commentsCount: number;
  shareCount: number;
}
export interface IGetVideoAction {
  type: string;
  payload: IGetVideo;
}

export interface IGetVideoSuccessPayload {}

export interface IGetVideoSuccessAction {
  type: string;
  payload: IGetVideoSuccessPayload;
}

export interface IGetVideoFailurePayload {
  authError: string;
}

export interface IGetVideoFailureAction {
  type: string;
  payload: IGetVideoFailurePayload;
}

export interface ICreateVideoDetails {
  remoteVideoUrl: string;
  videoCoverPic?: string;
  videoDescription: string;
  challengeId?: string;
}
export interface IUpdateVideoDetails {
  videoId: string;
  videoCoverPic?: string;
  videoDescription?: string;
}

export interface IVideoComment {
  commentId: string;
  videoId: string;
  comment: {
    text: string;
  };
  commentCreator: {
    userId: string;
    userName: string;
    profilePic: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

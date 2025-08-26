import { ICreateVideoDetails, IVideo, IGetVideo } from "./interfaces";
import { VideosActions } from "./actions";

interface IVideoReducerState {
  isUploadingVideo: boolean;

  createVideoDetails: ICreateVideoDetails | undefined;
  // updateVideoDetails: IUpdateVideoDetails | null;
  videoDetails: IVideo | undefined;

  videos: Array<IGetVideo> | undefined;

  recommendedVideos: {
    isLastPage: boolean;
    videosIds: string[];
  };
  challengeVideos: {
    isLastPage: boolean;
    videosIds: string[];
  };
  userProfileVideos: {
    isLastPage: boolean;
    videosIds: string[];
  };
  myProfileVideos: {
    isLastPage: boolean;
    videosIds: string[];
  };

  byVideoId: {}; // This will be a local storage of all the videos
  // {
  //     <videoId> : video: IVideo
  // }

  // videoComments: IVideoComment [],

  loaders: {
    createVideo: boolean;
    updateVideo: boolean;
    videoDetails: boolean;
    recommendedVideos: boolean;
    challengeVideos: boolean;
    userProfileVideos: boolean;
    myProfileVideos: boolean;
    videoComments: boolean;

    // Remove videos from local cache
    submitVideo: boolean;
    removeVideo: boolean;
    leaveChallenge: boolean;
  };
  errors: {
    createVideo: string;
    updateVideo: string;
    videoDetails: string;
    isUploadingVideo: string;
    recommendedVideos: string;
    challengeVideos: string;
    userProfileVideos: string;
    myProfileVideos: string;
    videoComments: string;

    // Remove videos from local cache
    submitVideo: string;
    removeVideo: string;
    leaveChallenge: string;
  };
}

const initialState = {
  myProfileVideos: false
};

export const videosReducer = (
  state: IVideoReducerState = initialState,
  action: { type: string; payload: any }
): IVideoReducerState => {
  console.log("Action Triggered ", action.type, action.payload);
  switch (action.type) {
    case VideosActions.FETCH_MY_VIDEOS:
      console.log("Called " + JSON.stringify(action.payload));
      return {
        ...state,
        videos: action.payload
      };
      break;

    default:
      return {
        ...state
      };
      break;
  }
};

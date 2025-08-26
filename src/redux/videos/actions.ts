import {
  IGetVideoAction,
  IGetVideoSuccessPayload,
  IGetVideoSuccessAction,
  IGetVideoFailureAction,
  IGetVideoFailurePayload,
  IGetVideo
} from "./interfaces";

const actionTypePrefix = "VIDEO/";
import { takeLatest, put } from "redux-saga/effects";

export const VideosActions = {
  // To upload a video
  UPLOAD_VIDEO: `${actionTypePrefix}`,
  UPLOAD_VIDEO_SUCCESS: `${actionTypePrefix}`,
  UPLOAD_VIDEO_FAILURE: `${actionTypePrefix}`,

  // To create a video record with the uploaded a video
  CREATE_VIDEO: `${actionTypePrefix}`,
  CREATE_VIDEO_SUCCESS: `${actionTypePrefix}`,
  CREATE_VIDEO_FAIURE: `${actionTypePrefix}`,

  // To update an existing video record
  UPDATE_VIDEO: `${actionTypePrefix}`,
  UPDATE_VIDEO_SUCCESS: `${actionTypePrefix}`,
  UPDATE_VIDEO_FAIURE: `${actionTypePrefix}`,

  // To fetch video details
  FETCH_VIDEO_DETAILS: `${actionTypePrefix}`,
  FETCH_VIDEO_DETAILS_SUCCESS: `${actionTypePrefix}`,
  FETCH_VIDEO_DETAILS_FAILURE: `${actionTypePrefix}`,

  // Fetch Recommended Videos for Home Screen
  FETCH_RECOMMENDED_VIDEOS: `${actionTypePrefix}`,
  FETCH_RECOMMENDED_VIDEOS_SUCCESS: `${actionTypePrefix}`,
  FETCH_RECOMMENDED_VIDEOS_FAILURE: `${actionTypePrefix}`,
  CLEAR_RECOMMENDED_VIDEOS: `${actionTypePrefix}`,

  // Fetch Videos of a challenge
  FETCH_CHALLENGE_VIDEOS: `${actionTypePrefix}`,
  FETCH_CHALLENGE_VIDEOS_SUCCESS: `${actionTypePrefix}`,
  FETCH_CHALLENGE_VIDEOS_FAILURE: `${actionTypePrefix}`,
  CLEAR_CHALLENGE_VIDEOS: `${actionTypePrefix}`,

  // Fetch Videos of a some other user
  FETCH_USER_PROFILE_VIDEOS: `${actionTypePrefix}`,
  FETCH_USER_PROFILE_VIDEOS_SUCCESS: `${actionTypePrefix}`,
  FETCH_USER_PROFILE_VIDEOS_FAILURE: `${actionTypePrefix}`,
  CLEAR_USER_PROFILE_VIDEOS: `${actionTypePrefix}`,

  // Fetch my profile videos
  FETCH_MY_VIDEOS: `${actionTypePrefix}`,
  FETCH_MY_VIDEOS_SUCCESS: `${actionTypePrefix}`,
  FETCH_MY_VIDEOS_FAILURE: `${actionTypePrefix}`,
  CLEAR_MY_VIDEOS: `${actionTypePrefix}`,

  // To update view on a video
  UPDATE_VIEW: `${actionTypePrefix}`,
  UPDATE_VIEW_SUCCESS: `${actionTypePrefix}`,
  UPDATE_VIEW_FAILURE: `${actionTypePrefix}`,

  // To update comment on a video
  ADD_COMMENT: `${actionTypePrefix}`,
  ADD_COMMENT_SUCCESS: `${actionTypePrefix}`,
  ADD_COMMENT_FAILURE: `${actionTypePrefix}`,

  // To update share count of a video
  UPDATE_SHARE: `${actionTypePrefix}`,
  UPDATE_SHARE_SUCCESS: `${actionTypePrefix}`,
  UPDATE_SHARE_FAILURE: `${actionTypePrefix}`,

  // To update vote on a video
  UPDATE_VOTE: `${actionTypePrefix}`,
  UPDATE_VOTE_SUCCESS: `${actionTypePrefix}`,
  UPDATE_VOTE_FAILURE: `${actionTypePrefix}`
};

export const getVideos = (payload: IGetVideo): IGetVideoAction => {
  return {
    type: VideosActions.FETCH_MY_VIDEOS,
    payload: payload
  };
};

export const getVideosSuccess = (payload: IGetVideo) => {
  return {
    type: VideosActions.FETCH_MY_VIDEOS,
    payload: payload
  };
};

export const getVideosFailure = (
  payload: IGetVideoFailurePayload
): IGetVideoFailureAction => {
  return {
    type: VideosActions.FETCH_MY_VIDEOS_FAILURE,
    payload: payload
  };
};

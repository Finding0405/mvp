import { takeLatest, put } from "redux-saga/effects";
import {
  VideosActions,
  getVideos,
  getVideosSuccess,
  getVideosFailure
} from "./actions";

export function* getVideosSaga() {
  try {
    console.log("called11");
    yield put(getVideosSuccess());
  } catch (error) {
    yield put(getVideosFailure());
  }
}

export function* watchVideos(): any {
  console.log("called11");
  yield takeLatest(VideosActions.FETCH_MY_VIDEOS, getVideosSaga);
}

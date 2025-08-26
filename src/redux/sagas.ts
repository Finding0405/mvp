import { all } from "redux-saga/effects";
import { watchAppData } from "@redux/root/sagas";
import { watchAuth } from "@redux/auth/sagas";
import { watchVideos } from "@redux/videos/sagas";
export default function* rootSaga(): any {
  yield all([watchAppData(), watchAuth(), watchVideos()]);
}

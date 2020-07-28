import { call, put, takeLatest } from 'redux-saga/effects';
import { fetchAppDataFailure, fetchAppDataSuccess, rootActionType } from '@redux/root/actions';


export function* fetchAppDataSaga(action: { type: string, payload: number }): any {
  try {
  //  const userProfile = yield call(ProfileRepository.getProfile, action.payload);
  //  yield put(fetchProfileSuccess(userProfile));
      yield put(fetchAppDataSuccess(true));
  } catch (e) {
    yield put(fetchAppDataFailure(e));
  }
}

export function* watchAppData() {
  yield takeLatest(rootActionType.FETCH_APP_DATA, fetchAppDataSaga);
}

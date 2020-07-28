import { all } from 'redux-saga/effects';
import { watchAppData } from '@redux/root/sagas';

export default function* rootSaga(): any {
  yield all([
    watchAppData(),
  ]);
}

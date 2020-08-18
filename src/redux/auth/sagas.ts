import { takeLatest, put } from "redux-saga/effects";
import { AuthActions, signInSuccess, signInFailure } from "./actions";



export function* signInSaga() {

    try {


     //   yield put(signInSuccess());
        
    } catch (error) {   
     // yield put(signInFailure());
    }
}

export function* signOutSaga() {
    try {
        
    } catch (error) {
        
    }
}

export function* sessionExpiredSaga() {
    try {
        
    } catch (error) {
        
    }
}

export function* refreshSessionTokenSaga() {
    try {
        
    } catch (error) {
        
    }
}


export function* watchAuth(): any {
    yield takeLatest(AuthActions.SIGN_IN, signInSaga);
    yield takeLatest(AuthActions.SIGN_OUT, signOutSaga);
    yield takeLatest(AuthActions.SESSION_EXPIRED, sessionExpiredSaga);
    yield takeLatest(AuthActions.REFRESH_SESSION_TOKEN, refreshSessionTokenSaga)
}
import { ISignInPayload, ISignInAction, ISignInSuccessPayload, ISignInSuccessAction, ISignInFailurePayload, ISignInFailureAction, ISessionExpiredPayload, ISessionExpiredAction, IRefreshTokenPayload, IRefreshTokenAction, ISignOutPayload, ISignOutAction, ISignOutSuccessPayload, ISignOutSuccessAction, ISignOutFailurePayload, ISignOutFailureAction } from "./interfaces";


const actionTypePrefix = 'AUTH/';

export const AuthActions = {

    SIGN_IN: `${actionTypePrefix}SIGN_IN`,
    SIGN_IN_SUCCESS: `${actionTypePrefix}SIGN_IN_SUCCESS`, 
    SIGN_IN_FAILURE: `${actionTypePrefix}SIGN_IN_FAILURE`,

    SIGN_OUT: `${actionTypePrefix}SIGN_OUT`,
    SIGN_OUT_SUCCESS: `${actionTypePrefix}SIGN_OUT_SUCCESS`,
    SIGN_OUT_FAILURE: `${actionTypePrefix}SIGN_OUT_FAILURE`,

    SESSION_EXPIRED: `${actionTypePrefix}SESSION_EXPIRED`,

    REFRESH_SESSION_TOKEN: `${actionTypePrefix}REFRESH_SESSION_TOKEN`,

}



const signIn = (payload: ISignInPayload) : ISignInAction => {
    return {
        type: AuthActions.SIGN_IN,
        payload: payload
    };
}

const signInSuccess = (payload: ISignInSuccessPayload) : ISignInSuccessAction => {
    return {
        type: AuthActions.SIGN_IN_SUCCESS,
        payload: payload
    };
}

const signInFailure = (payload: ISignInFailurePayload) : ISignInFailureAction => {
    return {
        type: AuthActions.SIGN_IN_FAILURE,
        payload: payload
    };
}


const signOut = (payload: ISignOutPayload) : ISignOutAction => {

    return {
        type: AuthActions.SIGN_OUT,
        payload: payload
    };
}

const signOutSuccess = (payload: ISignOutSuccessPayload) : ISignOutSuccessAction => {
    return {
        type: AuthActions.SIGN_OUT_SUCCESS,
        payload: payload
    };
}

const signOutFailure = (payload: ISignOutFailurePayload) : ISignOutFailureAction => {
    return {
        type: AuthActions.SIGN_IN_FAILURE,
        payload: payload
    };
}



const sessionExpired = (payload: ISessionExpiredPayload) : ISessionExpiredAction => {

    return {
        type: AuthActions.SESSION_EXPIRED,
        payload: payload
    }
}

const refreshToken = (payload: IRefreshTokenPayload) : IRefreshTokenAction  => {

    return {
        type: AuthActions.REFRESH_SESSION_TOKEN,
        payload: payload
    }
}




export {
    signIn,
    signInSuccess,
    signInFailure,

    sessionExpired,
    refreshToken,

    signOut,
    signOutSuccess,
    signOutFailure,
}
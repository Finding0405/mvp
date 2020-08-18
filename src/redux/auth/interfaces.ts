import { AuthToken, AuthMode } from "./reducers";


interface ISignInPayload {

}

interface ISignInAction {
    type: string;
    payload: ISignInPayload;
}


interface ISignInSuccessPayload {
    authToken: AuthToken;
    signInMode: AuthMode;
}

interface ISignInSuccessAction {
    type: string;
    payload: ISignInSuccessPayload;
}


interface ISignInFailurePayload {
    authError: string;
}

interface ISignInFailureAction {
    type: string;
    payload: ISignInFailurePayload;
}


interface ISessionExpiredPayload {

}

interface ISessionExpiredAction {
    type: string;
    payload: ISessionExpiredPayload;
}


interface ISignOutPayload {

}

interface ISignOutAction {
    type: string;
    payload: ISignOutPayload;
}


interface ISignOutSuccessPayload {

}

interface ISignOutSuccessAction  {
    type: string;
    payload: ISignOutSuccessPayload;
}


interface ISignOutFailurePayload {

}

interface ISignOutFailureAction {
    type: string;
    payload: ISignOutFailurePayload;
}


interface IRefreshTokenPayload{

}

interface IRefreshTokenAction{
    type: string;
    payload: IRefreshTokenPayload
}


export type {
    ISignInPayload,
    ISignInAction,

    ISignInSuccessPayload,
    ISignInSuccessAction,

    ISignInFailurePayload,
    ISignInFailureAction,


    ISignOutPayload,
    ISignOutAction,


    ISignOutSuccessPayload,
    ISignOutSuccessAction,


    ISignOutFailurePayload, 
    ISignOutFailureAction,

    ISessionExpiredPayload,
    ISessionExpiredAction,

    IRefreshTokenPayload,
    IRefreshTokenAction
};
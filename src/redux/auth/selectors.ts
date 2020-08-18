import { AuthMode, AuthToken } from "./reducers";


const getIsUserSignedInSelector = (state: any) : boolean=> {
    if(state.auth === undefined || state.auth.isSignedIn === undefined)
        return false;
    return state.auth.isSignedIn;
}

const getSignInModeSelector = (state: any) : AuthMode => {

    if(state.auth === undefined || state.auth.signInMode === undefined)
        return AuthMode.None;
    return state.auth.signInMode ; 
} 

const getAuthErrorSelector = (state: any) : string => {
    if(state.auth === undefined || state.auth.authError === undefined)
        return '';
    return state.auth.authError;
}

const getAuthTokenSelector = (state: any) : AuthToken | undefined  => {
    if(state.auth === undefined || state.auth.authToken === undefined || state.auth.authToken.token === undefined )
        return undefined;        
    return state.auth.authToken    
}


export {
    getIsUserSignedInSelector,
    getSignInModeSelector,
    getAuthErrorSelector,
    getAuthTokenSelector,
}
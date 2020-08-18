import { AuthActions } from "./actions";
import { act } from "react-test-renderer";

export enum AuthMode {
    Google = 'google',
    Phone = 'phone',
    None = 'node',
}

export interface AuthToken {
    expireAt: string | undefined; 
    token: string | undefined;
}

interface IAuthReducerState {
    authError: string
    isSignedIn: boolean;
    authToken: AuthToken | undefined;
    signInMode: AuthMode;
}

const initialState = {
    authError: '',
    isSignedIn: false,
    authToken: undefined,
    signInMode: AuthMode.None,
};


export const authReducer = (state: IAuthReducerState = initialState, action: { type: string, payload: any }) : IAuthReducerState => {
console.log("Action Triggered ", action.type, action.payload);
    switch (action.type) {
        case AuthActions.SIGN_IN:      
            return {
                ...state,
                authError: '',
            };
            break;
        case AuthActions.SIGN_IN_SUCCESS:

            return {
                ...state,
                isSignedIn: true,
                signInMode: action.payload.singInMode,
                authToken: action.payload.authToken,
                authError: '',
            }
        
            break;
        case AuthActions.SIGN_IN_FAILURE:
            return {
                ...initialState,
                isSignedIn: false,
                authError: action.payload.authError,
            }
    
            break;
        case AuthActions.SIGN_OUT:

            return {
                ...state,
                authError: '',
            }
            break;
        case AuthActions.SIGN_OUT_SUCCESS:
            return {
                ...initialState,
            }
            break;
        case AuthActions.SIGN_OUT_FAILURE:
            return {
                ...state,
                authError: action.payload.authError,
            }
            break;
        case AuthActions.SESSION_EXPIRED:
            return {
                ...state,
            }
            break;
        case AuthActions.REFRESH_SESSION_TOKEN:
            return {
                ...state,
            }
            break;
        default:
            return {
                ...state,
            }
            break;
    }

}
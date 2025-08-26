import { combineReducers } from "redux";

import { rootReducer } from "@redux/root/reducers";
import { authReducer } from "@redux/auth/reducers";
import { videosReducer } from "./videos/reducers";

const appReducer = combineReducers({
  root: rootReducer,
  auth: authReducer,
  video: videosReducer

  //  profile: profileReducer,
  //  challenges: challengesReducer,
  //  videos: videoReducer,
  // activities: acitivitiesReducer
});

// to clear redux after user triggers logout
export default (state: any, action: any) => {
  // if ( action.type === UserActions.CLEAR_USER ) {
  //   state = undefined;
  // }
  return appReducer(state, action);
};

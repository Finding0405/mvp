import { combineReducers } from 'redux';

import { rootReducer } from '@redux/root/reducers';

const appReducer = combineReducers({
   root: rootReducer,
});

// to clear redux after user triggers logout
export default (state: any, action: any) => {
  // if ( action.type === UserActions.CLEAR_USER ) {
  //   state = undefined;
  // }
  return appReducer(state, action);
};

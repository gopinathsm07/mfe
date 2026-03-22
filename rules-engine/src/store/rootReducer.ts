import { combineReducers } from '@reduxjs/toolkit';
import userReducer from './slice/userSlice';

const appReducer = combineReducers({
  user: userReducer
});

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const rootReducer = (state: ReturnType<typeof appReducer> | undefined, action: any) => {
  if (action.type === 'RESET') {
    state = undefined; // allows slices to reset to initialState
  }
  return appReducer(state, action);
};

export default rootReducer;

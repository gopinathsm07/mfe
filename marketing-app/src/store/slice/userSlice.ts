/* eslint-disable @typescript-eslint/no-explicit-any */

import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

interface IUserState {
  role: Record<string, any>;
  user: Record<string, any>;
}

const initialState: IUserState = {
  role: {},
  user: {}
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setRole(state, action: PayloadAction<any>) {
      state.role = action.payload;
    },
    setUser(state, action: PayloadAction<any>) {
      state.user = action.payload;
    }
  }
});

export const { setRole, setUser } = userSlice.actions;
export default userSlice.reducer;

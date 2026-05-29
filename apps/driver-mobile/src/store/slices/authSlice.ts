import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { User, Driver } from '@fooddash/types';

interface AuthState {
  user: User | null;
  driverProfile: Driver | null;
  token: string | null;
  isAuthenticated: boolean;
  isOnline: boolean;
  location: { lat: number; lng: number } | null;
}

const initialState: AuthState = {
  user: null,
  driverProfile: null,
  token: null,
  isAuthenticated: false,
  isOnline: false,
  location: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (
      state,
      action: PayloadAction<{ user: User; token: string; driverProfile: Driver }>,
    ) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.driverProfile = action.payload.driverProfile;
      state.isAuthenticated = true;
      state.isOnline = action.payload.driverProfile.isOnline;
    },
    toggleOnline: (state, action: PayloadAction<boolean>) => {
      state.isOnline = action.payload;
      if (state.driverProfile) {
        state.driverProfile.isOnline = action.payload;
      }
    },
    updateLocation: (state, action: PayloadAction<{ lat: number; lng: number }>) => {
      state.location = action.payload;
      if (state.driverProfile) {
        state.driverProfile.currentLocation = action.payload;
      }
    },
    logout: (state) => {
      state.user = null;
      state.driverProfile = null;
      state.token = null;
      state.isAuthenticated = false;
      state.isOnline = false;
      state.location = null;
    },
  },
});

export const { setCredentials, toggleOnline, updateLocation, logout } = authSlice.actions;
export default authSlice.reducer;

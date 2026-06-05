import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { Driver, DriverAvailabilityStatus } from '@fooddash/types';
import { apiClient } from './authSlice';

interface DriverProfileState {
  profile: Driver | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: DriverProfileState = {
  profile: null,
  isLoading: false,
  error: null,
};

export const fetchDriverProfile = createAsyncThunk(
  'driverProfile/fetch',
  async (_, { rejectWithValue }) => {
    try {
      const response = await apiClient.getDriverProfile();
      return response;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to fetch profile');
    }
  }
);

export const registerDriverProfile = createAsyncThunk(
  'driverProfile/register',
  async (payload: any, { rejectWithValue }) => {
    try {
      const response = await apiClient.registerDriverProfile(payload);
      return response;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to register profile');
    }
  }
);

export const updateDriverAvailability = createAsyncThunk(
  'driverProfile/updateAvailability',
  async (availability: DriverAvailabilityStatus, { rejectWithValue }) => {
    try {
      const response = await apiClient.updateDriverAvailability(availability);
      return response;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to update availability');
    }
  }
);

const driverProfileSlice = createSlice({
  name: 'driverProfile',
  initialState,
  reducers: {
    clearProfile: (state) => {
      state.profile = null;
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDriverProfile.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchDriverProfile.fulfilled, (state, action) => {
        state.isLoading = false;
        state.profile = action.payload;
      })
      .addCase(fetchDriverProfile.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(registerDriverProfile.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(registerDriverProfile.fulfilled, (state, action) => {
        state.isLoading = false;
        state.profile = action.payload;
      })
      .addCase(registerDriverProfile.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(updateDriverAvailability.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateDriverAvailability.fulfilled, (state, action) => {
        state.isLoading = false;
        state.profile = action.payload;
      })
      .addCase(updateDriverAvailability.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearProfile } = driverProfileSlice.actions;
export default driverProfileSlice.reducer;

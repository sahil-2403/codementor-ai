import { createAsyncThunk } from '@reduxjs/toolkit';
import { authApi } from '../../../api/authApi.js';

const getSessionUser = async () => {
  try {
    const data = await authApi.me();
    return data.user;
  } catch (error) {
    const requestUrl = error?.config?.url || '';
    if (error?.config?._authRetry || requestUrl.includes('/auth/refresh-token')) {
      return null;
    }

    try {
      await authApi.refresh();
      const data = await authApi.me();
      return data.user;
    } catch {
      return null;
    }
  }
};

export const initializeSession = createAsyncThunk(
  'auth/initializeSession',
  async () => getSessionUser(),
  {
    condition: (arg, { getState }) => {
      if (arg?.force) return true;
      return getState().auth.status !== 'loading';
    }
  }
);

export const loginUser = createAsyncThunk(
  'auth/login',
  async (payload, { rejectWithValue }) => {
    try {
      const data = await authApi.login(payload);
      return data.user;
    } catch (error) {
      return rejectWithValue(error?.message || 'Unable to log in.');
    }
  }
);

export const registerUser = createAsyncThunk(
  'auth/register',
  async (payload, { rejectWithValue }) => {
    try {
      return await authApi.register(payload);
    } catch (error) {
      return rejectWithValue(error?.message || 'Unable to create your account.');
    }
  }
);

export const logoutUser = createAsyncThunk(
  'auth/logout',
  async ({ logoutFromAllDevices = false } = {}, { rejectWithValue }) => {
    try {
      return logoutFromAllDevices
        ? await authApi.logoutAll()
        : await authApi.logout();
    } catch (error) {
      return rejectWithValue(error?.message || 'Unable to log out.');
    }
  }
);

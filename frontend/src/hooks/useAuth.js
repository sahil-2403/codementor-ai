import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { authApi } from '../api/authApi.js';
import {
  selectAuthLoading,
  selectCurrentUser,
  selectIsAuthenticated,
  signOut,
  updateUser
} from '../store/features/auth/authSlice.js';
import {
  initializeSession,
  loginUser,
  logoutUser,
  registerUser
} from '../store/features/auth/authThunks.js';

export const useAuth = () => {
  const dispatch = useDispatch();
  const user = useSelector(selectCurrentUser);
  const isLoading = useSelector(selectAuthLoading);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const error = useSelector((state) => state.auth.error);

  const login = useCallback(
    (payload) => dispatch(loginUser(payload)).unwrap(),
    [dispatch]
  );

  const register = useCallback(
    (payload) => dispatch(registerUser(payload)).unwrap(),
    [dispatch]
  );

  const logout = useCallback(async () => {
    try {
      return await dispatch(logoutUser()).unwrap();
    } finally {
      dispatch(signOut());
    }
  }, [dispatch]);

  const clearSession = useCallback(() => dispatch(signOut()), [dispatch]);

  const updateCurrentUser = useCallback(
    (userData) => dispatch(updateUser(userData)),
    [dispatch]
  );

  const reloadUser = useCallback(
    () => dispatch(initializeSession({ force: true })).unwrap(),
    [dispatch]
  );

  return {
    user,
    isLoading,
    isAuthenticated,
    error,
    login,
    register,
    verifyEmail: authApi.verifyEmail,
    resendVerification: authApi.resendVerification,
    logout,
    signOut: clearSession,
    updateUser: updateCurrentUser,
    reloadUser
  };
};

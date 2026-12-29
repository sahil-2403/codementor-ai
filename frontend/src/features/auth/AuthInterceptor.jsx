import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import api from '../../api/axiosInstance.js';
import { authApi } from '../../api/authApi.js';
import { useAuth } from '../../hooks/useAuth.js';
import { initializeSession } from '../../store/features/auth/authThunks.js';

export default function AuthInterceptor({ children }) {
  const dispatch = useDispatch();
  const { signOut } = useAuth();

  useEffect(() => {
    const interceptor = api.interceptors.response.use(
      (response) => response,
      async (error) => {
        const originalRequest = error.config;
        const requestUrl = originalRequest?.url || '';
        const isRefreshRequest = requestUrl.includes('/auth/refresh-token');
        const isAuthenticationRequest =
          requestUrl.includes('/auth/login') ||
          requestUrl.includes('/auth/register') ||
          requestUrl.includes('/auth/google/login') ||
          requestUrl.includes('/auth/google/register');

        if (
          error.response?.status === 401 &&
          originalRequest &&
          !originalRequest._authRetry &&
          !isRefreshRequest &&
          !isAuthenticationRequest
        ) {
          originalRequest._authRetry = true;

          try {
            await authApi.refresh();
            return api(originalRequest);
          } catch (refreshError) {
            signOut();
            return Promise.reject(refreshError);
          }
        }

        return Promise.reject(error);
      }
    );

    dispatch(initializeSession());

    return () => api.interceptors.response.eject(interceptor);
  }, [dispatch, signOut]);

  return children;
}

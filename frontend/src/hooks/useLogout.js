import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logoutUser } from '../store/features/auth/authThunks.js';

export function useLogout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const logoutUserFromApp = async ({ logoutFromAllDevices = false } = {}) => {
    const result = await dispatch(logoutUser({ logoutFromAllDevices })).unwrap();

    navigate('/login', {
      replace: true,
      state: {
        message: logoutFromAllDevices
          ? 'You have been logged out from all devices.'
          : 'You have been logged out successfully.'
      }
    });

    return result;
  };

  return { logoutUser: logoutUserFromApp };
}

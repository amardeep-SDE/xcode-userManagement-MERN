// src/features/auth/useAuth.js
import { useDispatch } from 'react-redux';
import axios from 'axios';
import {
  setCredentials,
  setLoading,
  setError,
  logout as clearAuth,
} from './authSlice';
import { useNavigate } from 'react-router-dom';

const useAuth = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const login = async (email, password) => {
    try {
      dispatch(setLoading(true));
      const res = await axios.post('http://localhost:5000/api/auth/login', {
        email,
        password,
      });

      const { accessToken, user } = res.data;
      dispatch(setCredentials({ accessToken, user }));

      // 🔁 Role-based redirect
      if (user.role === 'admin') {
        navigate('/admin/dashboard');
      } else {
        navigate('/user/dashboard');
      }
    } catch (err) {
      dispatch(setError(err.response?.data?.message || 'Login failed'));
    } finally {
      dispatch(setLoading(false));
    }
  };

  const registerUser = async ({ name, email, password, role }) => {
    try {
      dispatch(setLoading(true));
      await axios.post('http://localhost:5000/api/auth/register', {
        name,
        email,
        password,
        role,
      });
      alert('Registration successful. Please verify your email.');
      navigate('/login');
    } catch (err) {
      dispatch(setError(err.response?.data?.message || 'Registration failed'));
    } finally {
      dispatch(setLoading(false));
    }
  };

  const forgotPassword = async (email) => {
    try {
      dispatch(setLoading(true));
      const res = await axios.post('http://localhost:5000/api/auth/forgot-password', {
        email,
      });
      alert(res.data.message || 'Reset link sent');
    } catch (err) {
      dispatch(setError(err.response?.data?.message || 'Failed to send reset link'));
    } finally {
      dispatch(setLoading(false));
    }
  };

  const resetPassword = async (token, newPassword) => {
    try {
      dispatch(setLoading(true));
      const res = await axios.post(`http://localhost:5000/api/auth/reset-password/${token}`, {
        password: newPassword,
      });
      alert(res.data.message || 'Password reset successful');
      navigate('/login');
    } catch (err) {
      dispatch(setError(err.response?.data?.message || 'Reset failed'));
    } finally {
      dispatch(setLoading(false));
    }
  };

  const handleLogout = () => {
    dispatch(clearAuth());
    navigate('/login');
  };

  const googleLogin = async (credential) => {
    try {
      dispatch(setLoading(true));
      const res = await axios.post('http://localhost:5000/api/auth/google-login', {
        credential,
      });
      const { accessToken, user } = res.data;
      dispatch(setCredentials({ accessToken, user }));

      // 🔁 Role-based redirect
      if (user.role === 'admin') {
        navigate('/admin/dashboard');
      } else {
        navigate('/user/dashboard');
      }
    } catch (err) {
      dispatch(setError('Google login failed'));
      console.error('Google login error:', err);
    } finally {
      dispatch(setLoading(false));
    }
  };

  return {
    login,
    registerUser,
    forgotPassword,
    resetPassword,
    handleLogout,
    googleLogin,
  };
};

export default useAuth;

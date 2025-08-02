import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { setUser, setLoading, setError } from './userSlice';




const useUser = () => {
  const dispatch = useDispatch();
  const { accessToken } = useSelector((state) => state.auth);

  useEffect(() => {
    const fetchUser = async () => {
      dispatch(setLoading(true));
      try {
        const res = await axios.get('http://localhost:5000/api/user/me', {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
          withCredentials: true,
        });
        dispatch(setUser(res.data.user));
      } catch (err) {
        dispatch(setError(err.response?.data?.message || 'Failed to fetch user'));
      }
    };

    if (accessToken) fetchUser();
  }, [accessToken, dispatch]);
};

export default useUser;

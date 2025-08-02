import { useState, useEffect } from 'react';
import axios from 'axios';

const useAdminUsers = (initialPage = 1) => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(initialPage);
  const [pages, setPages] = useState(1);

  useEffect(() => {
    const fetchData = async () => {
      const res = await axios.get(`/api/admin/users?page=${page}&search=${search}`, { withCredentials: true });
      setUsers(res.data.users);
      setPages(res.data.pages);
    };
    fetchData();
  }, [page, search]);

  return { users, search, setSearch, page, setPage, pages };
};

export default useAdminUsers;

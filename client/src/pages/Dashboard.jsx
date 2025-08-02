import React from 'react';
import useUser from '../features/hooks/useUser';
import { useSelector } from 'react-redux';
import useAuth from '../features/auth/useAuth';

const Dashboard = () => {
  useUser(); // Fetch user data from API and store in Redux
  const { user, loading, error } = useSelector((state) => state.user);
  const { handleLogout } = useAuth(); // Logout functionality

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center px-4">
      <div className="max-w-md w-full bg-white p-6 rounded shadow">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <button
            onClick={handleLogout}
            className="text-sm text-white bg-red-500 hover:bg-red-600 px-3 py-1 rounded"
          >
            Logout
          </button>
        </div>

        {loading && <p className="text-gray-600">Loading user data...</p>}
        {error && <p className="text-red-500">{error}</p>}

        {user && (
          <div className="space-y-2">
            <p>
              <strong>Name:</strong> {user.name}
            </p>
            <p>
              <strong>Email:</strong> {user.email}
            </p>
            <p>
              <strong>Role:</strong> {user.role}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;

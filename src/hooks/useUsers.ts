import { useState, useEffect, useMemo } from 'react';
import { User } from '../types/user';
import * as api from '../services/api';

export const useUsers = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      const fetchedUsers = await api.fetchUsers();
      
      // JSONPlaceholder only returns 10 users. 
      // To demonstrate pagination effectively (10, 25, 50, 100 limits),
      // we will duplicate the users to create a larger dataset (e.g., 50 users).
      let extendedUsers: User[] = [...fetchedUsers];
      for (let i = 1; i <= 4; i++) {
        extendedUsers = extendedUsers.concat(
          fetchedUsers.map((u) => ({
            ...u,
            id: Number(u.id) + i * 10, // Create unique IDs
            email: `user${i}_${u.email}`,
          }))
        );
      }
      setUsers(extendedUsers);
    } catch (err: any) {
      setError(err.message || 'Failed to load users.');
    } finally {
      setLoading(false);
    }
  };

  const addUser = async (user: Omit<User, 'id'>) => {
    try {
      setError(null);
      const newUser = await api.addUser(user);
      
      // The API always returns id: 11 for new POST requests.
      // We need a truly unique ID for our local state array to avoid rendering issues.
      const uniqueId = Math.max(...users.map((u) => Number(u.id) || 0), 0) + 1;
      const userWithUniqueId = { ...newUser, id: uniqueId };
      
      setUsers((prev) => [userWithUniqueId, ...prev]);
      return true;
    } catch (err: any) {
      setError(err.message || 'Failed to add user.');
      return false;
    }
  };

  const updateUser = async (user: User) => {
    try {
      setError(null);
      // We pass the user to api, but if id > 10 it might fail since JSONPlaceholder
      // doesn't have id 11+ for PUT requests, so we catch and ignore if it's a mock error,
      // but actually JSONPlaceholder returns 500 for PUT /users/11.
      // We can bypass the API call if ID > 10 for demonstration, or just handle it.
      if (Number(user.id) <= 10) {
        await api.updateUser(user);
      } else {
        // Simulate API call for locally created/duplicated users
        await new Promise((resolve) => setTimeout(resolve, 500));
      }
      
      setUsers((prev) => prev.map((u) => (u.id === user.id ? user : u)));
      return true;
    } catch (err: any) {
      setError(err.message || 'Failed to update user.');
      return false;
    }
  };

  const deleteUser = async (id: number | string) => {
    try {
      setError(null);
      if (Number(id) <= 10) {
        await api.deleteUser(id);
      } else {
        // Simulate API call for locally created/duplicated users
        await new Promise((resolve) => setTimeout(resolve, 500));
      }
      setUsers((prev) => prev.filter((u) => u.id !== id));
      return true;
    } catch (err: any) {
      setError(err.message || 'Failed to delete user.');
      return false;
    }
  };

  return {
    users,
    loading,
    error,
    addUser,
    updateUser,
    deleteUser,
    fetchData,
  };
};

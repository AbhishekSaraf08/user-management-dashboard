import { useState, useEffect, useMemo } from 'react';
import { User } from '../types/user';
import * as api from '../services/api';

// Custom hook to manage the users state and CRUD operations
export const useUsers = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch users when the app loads
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      const fetchedUsers = await api.fetchUsers();
      setUsers(fetchedUsers);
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
      
      // JSONPlaceholder mock API always returns ID 11 for newly created items.
      // If we add multiple users, they'd all get ID 11, causing duplicate key bugs.
      // To fix this, we find the highest ID in our list and add 1 to generate a unique local ID.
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
      // The mock API doesn't know about users we created locally (ID 11 or higher)
      // and will throw a 500 error if we try to PUT to them.
      // We only call the real API for IDs <= 10, and simulate a loading delay for local users.
      if (Number(user.id) <= 10) {
        await api.updateUser(user);
      } else {
        // Mock a 500ms delay to make it feel like a real network request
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
      // Similar to update, the mock API will throw a 500 if we try to delete an ID > 10.
      // We skip the server request for these IDs and simulate the loading spinner locally.
      if (Number(id) <= 10) {
        await api.deleteUser(id);
      } else {
        // Mock a 500ms network delay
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


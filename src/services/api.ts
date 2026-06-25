import { ApiUser, User } from '../types/user';
import { mapApiUserToUser, mapUserToApiUser } from '../utils/userTransform';

const API_URL = 'https://jsonplaceholder.typicode.com/users';

export const fetchUsers = async (): Promise<User[]> => {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error('Failed to fetch users');
  }
  const apiUsers: ApiUser[] = await response.json();
  return apiUsers.map(mapApiUserToUser);
};

export const addUser = async (user: Omit<User, 'id'>): Promise<User> => {
  const apiPayload = mapUserToApiUser(user);
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(apiPayload),
  });

  if (!response.ok) {
    throw new Error('Failed to add user');
  }

  const newApiUser = await response.json();
  
  // JSONPlaceholder returns the id
  return {
    ...user,
    id: newApiUser.id,
  };
};

export const updateUser = async (user: User): Promise<User> => {
  const apiPayload = mapUserToApiUser(user);
  const response = await fetch(`${API_URL}/${user.id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(apiPayload),
  });

  if (!response.ok) {
    throw new Error('Failed to update user');
  }

  return user; // Return the user since the mock API will just succeed
};

export const deleteUser = async (id: number | string): Promise<void> => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw new Error('Failed to delete user');
  }
};

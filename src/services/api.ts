import { ApiUser, User } from '../types/user';
import { mapApiUserToUser, mapUserToApiUser } from '../utils/userTransform';

const API_URL = 'https://jsonplaceholder.typicode.com/users';

// Fetch all users from the mock API and map them to our UI data structure
export const fetchUsers = async (): Promise<User[]> => {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error('Failed to fetch users');
  }
  const apiUsers: ApiUser[] = await response.json();
  return apiUsers.map(mapApiUserToUser);
};

// Send a POST request to add a new user to the mock database
export const addUser = async (user: Omit<User, 'id'>): Promise<User> => {
  // Convert our UI user structure to the API payload structure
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
  
  // The mock API returns the newly created ID (which is always 11)
  return {
    ...user,
    id: newApiUser.id,
  };
};

// Send a PUT request to update an existing user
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

  // We return the updated user directly since JSONPlaceholder doesn't persist changes
  return user;
};

// Send a DELETE request to remove a user by ID
export const deleteUser = async (id: number | string): Promise<void> => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw new Error('Failed to delete user');
  }
};


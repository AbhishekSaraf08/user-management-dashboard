import * as api from '../api';
import { User, ApiUser } from '../../types/user';

global.fetch = jest.fn();

describe('api service', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('fetchUsers should fetch and map data correctly', async () => {
    const mockApiUsers: ApiUser[] = [
      {
        id: 1,
        name: 'John Doe',
        username: 'jdoe',
        email: 'john@example.com',
        company: { name: 'Tech' },
      },
    ];

    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockApiUsers,
    });

    const result = await api.fetchUsers();
    expect(global.fetch).toHaveBeenCalledWith('https://jsonplaceholder.typicode.com/users');
    expect(result).toEqual([
      {
        id: 1,
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@example.com',
        department: 'Tech',
      },
    ]);
  });

  it('addUser should POST and return user with id', async () => {
    const newUser: Omit<User, 'id'> = {
      firstName: 'Jane',
      lastName: 'Smith',
      email: 'jane@example.com',
      department: 'HR',
    };

    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => ({ id: 11 }), // Mock JSONPlaceholder response
    });

    const result = await api.addUser(newUser);
    expect(global.fetch).toHaveBeenCalledWith('https://jsonplaceholder.typicode.com/users', expect.objectContaining({
      method: 'POST',
      body: JSON.stringify({
        name: 'Jane Smith',
        email: 'jane@example.com',
        company: { name: 'HR' },
      }),
    }));
    expect(result.id).toBe(11);
    expect(result.firstName).toBe('Jane');
  });

  it('updateUser should PUT and return updated user', async () => {
    const userToUpdate: User = {
      id: 1,
      firstName: 'Jane',
      lastName: 'Smith',
      email: 'jane@example.com',
      department: 'HR',
    };

    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => ({}),
    });

    const result = await api.updateUser(userToUpdate);
    expect(global.fetch).toHaveBeenCalledWith('https://jsonplaceholder.typicode.com/users/1', expect.objectContaining({
      method: 'PUT',
    }));
    expect(result).toEqual(userToUpdate);
  });

  it('deleteUser should send DELETE request', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
    });

    await api.deleteUser(5);
    expect(global.fetch).toHaveBeenCalledWith('https://jsonplaceholder.typicode.com/users/5', expect.objectContaining({
      method: 'DELETE',
    }));
  });

  it('should throw error on failed fetch', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
    });

    await expect(api.fetchUsers()).rejects.toThrow('Failed to fetch users');
  });
});

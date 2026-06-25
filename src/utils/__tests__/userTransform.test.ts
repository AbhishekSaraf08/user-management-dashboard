import { mapApiUserToUser, mapUserToApiUser } from '../userTransform';
import { ApiUser, User } from '../../types/user';

describe('userTransform utils', () => {
  it('should map ApiUser to User correctly', () => {
    const apiUser: ApiUser = {
      id: 1,
      name: 'Leanne Graham',
      username: 'Bret',
      email: 'Sincere@april.biz',
      company: {
        name: 'Romaguera-Crona',
      },
    };

    const expectedUser: User = {
      id: 1,
      firstName: 'Leanne',
      lastName: 'Graham',
      email: 'Sincere@april.biz',
      department: 'Romaguera-Crona',
    };

    expect(mapApiUserToUser(apiUser)).toEqual(expectedUser);
  });

  it('should handle ApiUser without company correctly', () => {
    const apiUser: ApiUser = {
      id: 2,
      name: 'John Doe',
      username: 'jdoe',
      email: 'john@example.com',
    };

    const expectedUser: User = {
      id: 2,
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@example.com',
      department: 'N/A',
    };

    expect(mapApiUserToUser(apiUser)).toEqual(expectedUser);
  });

  it('should map User to ApiUser correctly', () => {
    const user: User = {
      id: 3,
      firstName: 'Jane',
      lastName: 'Smith',
      email: 'jane@example.com',
      department: 'Engineering',
    };

    const expectedApiUser: Partial<ApiUser> = {
      name: 'Jane Smith',
      email: 'jane@example.com',
      company: {
        name: 'Engineering',
      },
    };

    expect(mapUserToApiUser(user)).toEqual(expectedApiUser);
  });
});

import { ApiUser, User } from '../types/user';

export const mapApiUserToUser = (apiUser: ApiUser): User => {
  const nameParts = apiUser.name.split(' ');
  const firstName = nameParts[0] || '';
  const lastName = nameParts.slice(1).join(' ') || '';

  return {
    id: apiUser.id,
    firstName,
    lastName,
    email: apiUser.email,
    department: apiUser.company?.name || 'N/A',
  };
};

export const mapUserToApiUser = (user: Omit<User, 'id'> | User): Partial<ApiUser> => {
  return {
    name: `${user.firstName} ${user.lastName}`.trim(),
    email: user.email,
    company: {
      name: user.department,
    },
  };
};

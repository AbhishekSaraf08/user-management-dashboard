import { ApiUser, User } from '../types/user';

// The API gives us a single "name" string and nested company info.
// We convert it here to split the name into first/last names and flatten company to department.
export const mapApiUserToUser = (apiUser: ApiUser): User => {
  // Split the full name by space to separate first name and last name
  const nameParts = apiUser.name.split(' ');
  const firstName = nameParts[0] || '';
  const lastName = nameParts.slice(1).join(' ') || '';

  return {
    id: apiUser.id,
    firstName,
    lastName,
    email: apiUser.email,
    department: apiUser.company?.name || 'N/A', // Fallback to 'N/A' if company name is missing
  };
};

// Convert our flat UI User model back into the nested structure the API expects
export const mapUserToApiUser = (user: Omit<User, 'id'> | User): Partial<ApiUser> => {
  return {
    name: `${user.firstName} ${user.lastName}`.trim(),
    email: user.email,
    company: {
      name: user.department,
    },
  };
};


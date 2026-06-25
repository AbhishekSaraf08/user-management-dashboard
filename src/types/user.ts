export interface Company {
  name: string;
  catchPhrase?: string;
  bs?: string;
}

export interface ApiUser {
  id: number;
  name: string;
  username?: string;
  email: string;
  phone?: string;
  website?: string;
  company?: Company;
  address?: any;
}

export interface User {
  id: number | string;
  firstName: string;
  lastName: string;
  email: string;
  department: string;
}

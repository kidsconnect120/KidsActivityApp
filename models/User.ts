export interface Child {
  id: string;
  name: string;
  birthDate: Date;
  interests: string[];
  specialNeeds?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  children: Child[];
  createdAt: Date;
  updatedAt: Date;
}
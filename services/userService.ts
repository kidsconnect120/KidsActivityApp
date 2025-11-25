import { User, Child } from '../models/User';

// Mock data for demonstration
let users: User[] = [
  {
    id: 'user1',
    name: 'Sarah Johnson',
    email: 'sarah@example.com',
    phone: '555-1234',
    address: '123 Main St, Anytown, USA',
    children: [
      {
        id: 'child1',
        name: 'Emma Johnson',
        birthDate: new Date(2018, 5, 15),
        interests: ['art', 'music'],
      },
      {
        id: 'child2',
        name: 'Noah Johnson',
        birthDate: new Date(2020, 8, 3),
        interests: ['sports', 'outdoor'],
      },
    ],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'user2',
    name: 'Michael Chen',
    email: 'michael@example.com',
    phone: '555-5678',
    address: '456 Oak Ave, Anytown, USA',
    children: [
      {
        id: 'child3',
        name: 'Sophia Chen',
        birthDate: new Date(2019, 2, 20),
        interests: ['science', 'reading'],
      },
    ],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

export const getAllUsers = (): Promise<User[]> => {
  return new Promise<User[]>((resolve) => {
    setTimeout(() => {
      resolve(users);
    }, 500);
  });
};

export const getUserById = (id: string): Promise<User | undefined> => {
  return new Promise<User | undefined>((resolve) => {
    setTimeout(() => {
      const user = users.find(user => user.id === id);
      resolve(user);
    }, 500);
  });
};

export const createUser = (user: Omit<User, 'id' | 'createdAt' | 'updatedAt'>): Promise<User> => {
  return new Promise<User>((resolve) => {
    setTimeout(() => {
      const newUser: User = {
        ...user,
        id: `user${users.length + 1}`,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      users.push(newUser);
      resolve(newUser);
    }, 500);
  });
};

export const updateUser = (id: string, updates: Partial<User>): Promise<User | null> => {
  return new Promise<User | null>((resolve) => {
    setTimeout(() => {
      const index = users.findIndex(user => user.id === id);
      if (index === -1) {
        resolve(null);
        return;
      }
      
      users[index] = {
        ...users[index],
        ...updates,
        updatedAt: new Date(),
      };
      
      resolve(users[index]);
    }, 500);
  });
};

export const deleteUser = (id: string): Promise<boolean> => {
  return new Promise<boolean>((resolve) => {
    setTimeout(() => {
      const initialLength = users.length;
      users = users.filter(user => user.id !== id);
      resolve(users.length !== initialLength);
    }, 500);
  });
};

export const addChildToUser = (userId: string, child: Omit<Child, 'id'>): Promise<User | null> => {
  return new Promise<User | null>((resolve) => {
    setTimeout(() => {
      const user = users.find(u => u.id === userId);
      if (!user) {
        resolve(null);
        return;
      }
      
      const newChild: Child = {
        ...child,
        id: `child${user.children.length + 1}`,
      };
      
      user.children.push(newChild);
      user.updatedAt = new Date();
      resolve(user);
    }, 500);
  });
};
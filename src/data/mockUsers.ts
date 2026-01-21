import { User } from '@/types';

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    email: 'sarah.chen@company.sg',
    role: 'admin',
    department: 'HR',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
  },
  {
    id: '2',
    name: 'Marcus Tan',
    email: 'marcus.tan@company.sg',
    role: 'manager',
    department: 'Engineering',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus',
  },
  {
    id: '3',
    name: 'Emily Wong',
    email: 'emily.wong@company.sg',
    role: 'employee',
    department: 'Marketing',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
  },
  {
    id: '4',
    name: 'David Lim',
    email: 'david.lim@company.sg',
    role: 'employee',
    department: 'Sales',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
  },
  {
    id: '5',
    name: 'Priya Kumar',
    email: 'priya.kumar@company.sg',
    role: 'employee',
    department: 'Engineering',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Priya',
  },
];

export const currentUser = mockUsers[0]; // Sarah Chen (Admin)

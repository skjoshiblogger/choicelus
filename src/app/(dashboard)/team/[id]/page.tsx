
import { UserDetailClient } from '@/components/team/user-detail-client';

const allUsers = [
  {
    id: 'USR001',
    name: 'Anjali Sharma',
    role: 'ASM',
    email: 'anjali.sharma@example.com',
    mobile: '+91 98765 43210',
    joined: '2023-01-15',
    avatar: 'https://i.pravatar.cc/150?u=USR001',
    assignedTo: null,
  },
  {
    id: 'USR002',
    name: 'Rohan Verma',
    role: 'SO',
    email: 'rohan.verma@example.com',
    mobile: '+91 87654 32109',
    joined: '2023-02-20',
    avatar: 'https://i.pravatar.cc/150?u=USR002',
    assignedTo: 'USR001',
  },
  {
    id: 'USR003',
    name: 'Priya Singh',
    role: 'Salesman',
    email: 'priya.singh@example.com',
    mobile: '+91 76543 21098',
    joined: '2023-03-10',
    avatar: 'https://i.pravatar.cc/150?u=USR003',
    assignedTo: 'USR002',
  },
  {
    id: 'USR004',
    name: 'Amit Patel',
    role: 'Salesman',
    email: 'amit.patel@example.com',
    mobile: '+91 65432 10987',
    joined: '2023-03-12',
    avatar: 'https://i.pravatar.cc/150?u=USR004',
    assignedTo: 'USR005',
  },
    {
    id: 'USR005',
    name: 'Vikram Mehta',
    role: 'SO',
    email: 'vikram.mehta@example.com',
    mobile: '+91 43210 98765',
    joined: '2022-11-05',
    avatar: 'https://i.pravatar.cc/150?u=USR005',
    assignedTo: 'USR001',
  },
  {
    id: 'USR006',
    name: 'Meera Desai',
    role: 'Salesman',
    email: 'meera.desai@example.com',
    mobile: '+91 32109 87654',
    joined: '2024-01-02',
    avatar: 'https://i.pravatar.cc/150?u=USR006',
    assignedTo: 'USR002',
  },
  {
    id: 'USR007',
    name: 'Suresh Gupta',
    role: 'SO',
    email: 'suresh.gupta@example.com',
    mobile: '+91 98765 12345',
    joined: '2023-05-25',
    avatar: 'https://i.pravatar.cc/150?u=USR007',
    assignedTo: 'USR001',
  },
  {
    id: 'USR008',
    name: 'Kavita Iyer',
    role: 'Salesman',
    email: 'kavita.iyer@example.com',
    mobile: '+91 87654 54321',
    joined: '2023-06-01',
    avatar: 'https://i.pravatar.cc/150?u=USR008',
    assignedTo: 'USR007',
  },
  {
    id: 'USR009',
    name: 'Rajesh Kumar',
    role: 'Salesman',
    email: 'rajesh.kumar@example.com',
    mobile: '+91 76543 67890',
    joined: '2023-06-02',
    avatar: 'https://i.pravatar.cc/150?u=USR009',
    assignedTo: 'USR007',
  },
  {
    id: 'USR010',
    name: 'Nisha Agarwal',
    role: 'Salesman',
    email: 'nisha.agarwal@example.com',
    mobile: '+91 65432 09876',
    joined: '2023-04-18',
    avatar: 'https://i.pravatar.cc/150?u=USR010',
    assignedTo: 'USR005',
  },
  {
    id: 'CUST001',
    name: 'Global Logistics',
    role: 'C&F',
    email: 'contact@globallogistics.com',
    mobile: '+91 99988 77665',
    joined: '2024-07-30',
    avatar: 'https://i.pravatar.cc/150?u=CUST001',
    assignedTo: null,
  },
  {
    id: 'CUST002',
    name: 'National Distributors',
    role: 'Super Stockist',
    email: 'purchasing@nationaldist.com',
    mobile: '+91 88877 66554',
    joined: '2024-07-31',
    avatar: 'https://i.pravatar.cc/150?u=CUST002',
    assignedTo: null,
  },
  {
    id: 'CUST003',
    name: 'City Wholesalers',
    role: 'Distributor',
    email: 'orders@citywholesalers.net',
    mobile: '+91 77766 55443',
    joined: '2024-08-01',
    avatar: 'https://i.pravatar.cc/150?u=CUST003',
    assignedTo: null,
  }
];

export async function generateStaticParams() {
    return allUsers.map((user) => ({
        id: user.id,
    }))
}


export default function UserDetailPage({ params }: { params: { id: string } }) {
    const { id } = params;

    const user = allUsers.find(u => u.id === id);
    const manager = user?.assignedTo ? allUsers.find(u => u.id === user.assignedTo) : null;
    const teamMembers = allUsers.filter(u => u.assignedTo === id);

    if (!user) {
        return <div className="p-4">User not found.</div>
    }

    return (
        <UserDetailClient
            user={user}
            manager={manager}
            teamMembers={teamMembers}
        />
    );
}
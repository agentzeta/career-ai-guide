
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, Shield, Ban, Flag, MoreHorizontal, User } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface UserManagerProps {
  onBack: () => void;
}

const UserManager: React.FC<UserManagerProps> = ({ onBack }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTab, setSelectedTab] = useState<'all' | 'flagged' | 'blocked'>('all');

  const users = [
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'user', status: 'active', joined: '2 days ago', flags: 0 },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'user', status: 'active', joined: '1 week ago', flags: 2 },
    { id: 3, name: 'Mike Johnson', email: 'mike@example.com', role: 'admin', status: 'active', joined: '1 month ago', flags: 0 },
    { id: 4, name: 'Sarah Wilson', email: 'sarah@example.com', role: 'user', status: 'blocked', joined: '2 weeks ago', flags: 5 }
  ];

  const flaggedContent = [
    { id: 1, user: 'Jane Smith', content: 'Inappropriate comment in community', type: 'comment', date: '1 hour ago' },
    { id: 2, user: 'Sarah Wilson', content: 'Spam post about external services', type: 'post', date: '2 hours ago' }
  ];

  const handleUserAction = (userId: number, action: string) => {
    console.log(`${action} user ${userId}`);
    // Implement user management actions
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (selectedTab === 'flagged') return matchesSearch && user.flags > 0;
    if (selectedTab === 'blocked') return matchesSearch && user.status === 'blocked';
    return matchesSearch;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">User Management</h2>
        <Button variant="outline" onClick={onBack}>Back</Button>
      </div>

      <div className="grid md:grid-cols-4 gap-4">
        <Card className="p-4 text-center">
          <User className="w-8 h-8 mx-auto mb-2 text-blue-600" />
          <p className="text-2xl font-bold">{users.length}</p>
          <p className="text-sm text-gray-600">Total Users</p>
        </Card>
        <Card className="p-4 text-center">
          <Flag className="w-8 h-8 mx-auto mb-2 text-orange-600" />
          <p className="text-2xl font-bold">{users.filter(u => u.flags > 0).length}</p>
          <p className="text-sm text-gray-600">Flagged Users</p>
        </Card>
        <Card className="p-4 text-center">
          <Ban className="w-8 h-8 mx-auto mb-2 text-red-600" />
          <p className="text-2xl font-bold">{users.filter(u => u.status === 'blocked').length}</p>
          <p className="text-sm text-gray-600">Blocked Users</p>
        </Card>
        <Card className="p-4 text-center">
          <Shield className="w-8 h-8 mx-auto mb-2 text-green-600" />
          <p className="text-2xl font-bold">{users.filter(u => u.role === 'admin').length}</p>
          <p className="text-sm text-gray-600">Admins</p>
        </Card>
      </div>

      <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg w-fit">
        <Button
          variant={selectedTab === 'all' ? 'default' : 'ghost'}
          onClick={() => setSelectedTab('all')}
          size="sm"
        >
          All Users
        </Button>
        <Button
          variant={selectedTab === 'flagged' ? 'default' : 'ghost'}
          onClick={() => setSelectedTab('flagged')}
          size="sm"
        >
          Flagged
        </Button>
        <Button
          variant={selectedTab === 'blocked' ? 'default' : 'ghost'}
          onClick={() => setSelectedTab('blocked')}
          size="sm"
        >
          Blocked
        </Button>
      </div>

      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Users</h3>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Search users..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 w-64"
            />
          </div>
        </div>

        <div className="space-y-3">
          {filteredUsers.map((user) => (
            <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-medium">
                  {user.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h4 className="font-medium">{user.name}</h4>
                  <p className="text-sm text-gray-600">{user.email}</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <Badge variant={user.role === 'admin' ? 'default' : 'secondary'}>
                  {user.role}
                </Badge>
                <Badge variant={user.status === 'active' ? 'default' : 'destructive'}>
                  {user.status}
                </Badge>
                {user.flags > 0 && (
                  <Badge variant="outline" className="text-orange-600">
                    {user.flags} flags
                  </Badge>
                )}
                <span className="text-sm text-gray-500">{user.joined}</span>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="sm">
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuItem onClick={() => handleUserAction(user.id, 'promote')}>
                      Make Admin
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleUserAction(user.id, 'block')}>
                      Block User
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleUserAction(user.id, 'delete')}>
                      Delete User
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {selectedTab === 'flagged' && (
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Flagged Content</h3>
          <div className="space-y-3">
            {flaggedContent.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg bg-orange-50">
                <div>
                  <h4 className="font-medium">{item.user}</h4>
                  <p className="text-sm text-gray-600">{item.content}</p>
                  <div className="flex items-center space-x-2 mt-1">
                    <Badge variant="outline">{item.type}</Badge>
                    <span className="text-xs text-gray-500">{item.date}</span>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Button size="sm" variant="outline">Approve</Button>
                  <Button size="sm" variant="destructive">Remove</Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
};

export default UserManager;

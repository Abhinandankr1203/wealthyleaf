import React from 'react';
import UserTable from './UserTable';

const UserManagement: React.FC = () => {
  return (
    <div className="container-fluid">
      <h1 className="h3 mb-4 text-gray-800">User Management</h1>
      <UserTable />
    </div>
  );
};

export default UserManagement;
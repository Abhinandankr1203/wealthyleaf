import React, { useState, useEffect } from 'react';

interface Role {
  id: string;
  name: string;
  description: string;
  permissions: string[];
  userCount: number;
  isActive: boolean;
  createdAt: string;
}

interface Permission {
  id: string;
  name: string;
  category: string;
  description: string;
}

const RolesPermissionsPage: React.FC = () => {
  const [roles, setRoles] = useState<Role[]>([]);
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [activeTab, setActiveTab] = useState<'roles' | 'permissions'>('roles');
  const [newRole, setNewRole] = useState({
    name: '',
    description: '',
    permissions: [] as string[]
  });

  useEffect(() => {
    // Load demo roles and permissions
    const demoRoles: Role[] = [
      {
        id: '1',
        name: 'Super Admin',
        description: 'Full system access with all permissions',
        permissions: ['user_management', 'system_settings', 'compliance', 'reports', 'fund_management'],
        userCount: 2,
        isActive: true,
        createdAt: '2024-01-15'
      },
      {
        id: '2',
        name: 'Admin',
        description: 'Administrative access with limited system settings',
        permissions: ['user_management', 'reports', 'fund_management'],
        userCount: 5,
        isActive: true,
        createdAt: '2024-01-20'
      },
      {
        id: '3',
        name: 'Broker Manager',
        description: 'Manage brokers and client relationships',
        permissions: ['client_management', 'broker_tools', 'reports'],
        userCount: 12,
        isActive: true,
        createdAt: '2024-02-01'
      },
      {
        id: '4',
        name: 'Senior Broker',
        description: 'Advanced broker with team management',
        permissions: ['client_management', 'broker_tools', 'team_management'],
        userCount: 25,
        isActive: true,
        createdAt: '2024-02-10'
      },
      {
        id: '5',
        name: 'Broker',
        description: 'Standard broker with client management',
        permissions: ['client_management', 'broker_tools'],
        userCount: 150,
        isActive: true,
        createdAt: '2024-02-15'
      },
      {
        id: '6',
        name: 'Compliance Officer',
        description: 'Compliance monitoring and reporting',
        permissions: ['compliance', 'reports', 'audit_logs'],
        userCount: 3,
        isActive: true,
        createdAt: '2024-03-01'
      }
    ];

    const demoPermissions: Permission[] = [
      { id: '1', name: 'User Management', category: 'Administration', description: 'Create, edit, and manage user accounts' },
      { id: '2', name: 'System Settings', category: 'Administration', description: 'Configure system-wide settings' },
      { id: '3', name: 'Fund Management', category: 'Investment', description: 'Manage mutual fund listings and data' },
      { id: '4', name: 'Client Management', category: 'Business', description: 'Manage client accounts and portfolios' },
      { id: '5', name: 'Broker Tools', category: 'Business', description: 'Access broker-specific tools and features' },
      { id: '6', name: 'Reports', category: 'Analytics', description: 'Generate and view reports' },
      { id: '7', name: 'Compliance', category: 'Regulatory', description: 'Access compliance tools and monitoring' },
      { id: '8', name: 'Team Management', category: 'Business', description: 'Manage team members and assignments' },
      { id: '9', name: 'Audit Logs', category: 'Security', description: 'View system audit logs and activities' },
      { id: '10', name: 'Financial Reports', category: 'Analytics', description: 'Access financial reporting tools' }
    ];

    setRoles(demoRoles);
    setPermissions(demoPermissions);
  }, []);

  const handleCreateRole = () => {
    if (newRole.name && newRole.description) {
      const role: Role = {
        id: (roles.length + 1).toString(),
        name: newRole.name,
        description: newRole.description,
        permissions: newRole.permissions,
        userCount: 0,
        isActive: true,
        createdAt: new Date().toISOString().split('T')[0]
      };
      setRoles([...roles, role]);
      setNewRole({ name: '', description: '', permissions: [] });
      setShowCreateModal(false);
    }
  };

  const toggleRoleStatus = (roleId: string) => {
    setRoles(roles.map(role => 
      role.id === roleId ? { ...role, isActive: !role.isActive } : role
    ));
  };

  const getPermissionsByCategory = () => {
    const categories: { [key: string]: Permission[] } = {};
    permissions.forEach(permission => {
      if (!categories[permission.category]) {
        categories[permission.category] = [];
      }
      categories[permission.category].push(permission);
    });
    return categories;
  };

  return (
    <div>
      <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
        <h1 className="h2">
          <i className="fas fa-user-shield text-primary me-2"></i>
          Roles & Permissions Management
        </h1>
        <button 
          className="btn btn-primary"
          onClick={() => setShowCreateModal(true)}
        >
          <i className="fas fa-plus me-2"></i>Create Role
        </button>
      </div>

      {/* Navigation Tabs */}
      <ul className="nav nav-tabs mb-4">
        <li className="nav-item">
          <button 
            className={`nav-link ${activeTab === 'roles' ? 'active' : ''}`}
            onClick={() => setActiveTab('roles')}
          >
            <i className="fas fa-users me-2"></i>Roles ({roles.length})
          </button>
        </li>
        <li className="nav-item">
          <button 
            className={`nav-link ${activeTab === 'permissions' ? 'active' : ''}`}
            onClick={() => setActiveTab('permissions')}
          >
            <i className="fas fa-key me-2"></i>Permissions ({permissions.length})
          </button>
        </li>
      </ul>

      {activeTab === 'roles' && (
        <div className="row">
          <div className="col-md-8">
            <div className="card">
              <div className="card-header">
                <h5 className="mb-0">System Roles</h5>
              </div>
              <div className="card-body p-0">
                <div className="table-responsive">
                  <table className="table table-hover mb-0">
                    <thead className="table-light">
                      <tr>
                        <th>Role Name</th>
                        <th>Description</th>
                        <th>Users</th>
                        <th>Permissions</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {roles.map(role => (
                        <tr key={role.id}>
                          <td>
                            <div className="fw-bold">{role.name}</div>
                            <small className="text-muted">Created: {role.createdAt}</small>
                          </td>
                          <td>{role.description}</td>
                          <td>
                            <span className="badge bg-info">{role.userCount}</span>
                          </td>
                          <td>
                            <span className="badge bg-primary">{role.permissions.length}</span>
                          </td>
                          <td>
                            <span className={`badge ${role.isActive ? 'bg-success' : 'bg-secondary'}`}>
                              {role.isActive ? 'Active' : 'Inactive'}
                            </span>
                          </td>
                          <td>
                            <div className="btn-group btn-group-sm">
                              <button 
                                className="btn btn-outline-primary"
                                onClick={() => setSelectedRole(role)}
                              >
                                <i className="fas fa-eye"></i>
                              </button>
                              <button 
                                className="btn btn-outline-secondary"
                                onClick={() => toggleRoleStatus(role.id)}
                              >
                                <i className={`fas ${role.isActive ? 'fa-pause' : 'fa-play'}`}></i>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            {selectedRole && (
              <div className="card">
                <div className="card-header">
                  <h6 className="mb-0">Role Details: {selectedRole.name}</h6>
                </div>
                <div className="card-body">
                  <div className="mb-3">
                    <label className="form-label fw-bold">Description</label>
                    <p className="text-muted">{selectedRole.description}</p>
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-bold">Permissions</label>
                    <div className="d-flex flex-wrap gap-1">
                      {selectedRole.permissions.map(permission => (
                        <span key={permission} className="badge bg-primary">
                          {permission.replace('_', ' ')}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-bold">Statistics</label>
                    <div className="row text-center">
                      <div className="col-6">
                        <div className="border rounded p-2">
                          <div className="h5 mb-0 text-primary">{selectedRole.userCount}</div>
                          <small className="text-muted">Users</small>
                        </div>
                      </div>
                      <div className="col-6">
                        <div className="border rounded p-2">
                          <div className="h5 mb-0 text-success">{selectedRole.permissions.length}</div>
                          <small className="text-muted">Permissions</small>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'permissions' && (
        <div className="row">
          {Object.entries(getPermissionsByCategory()).map(([category, categoryPermissions]) => (
            <div key={category} className="col-md-6 mb-4">
              <div className="card">
                <div className="card-header">
                  <h6 className="mb-0">
                    <i className="fas fa-folder me-2"></i>{category}
                  </h6>
                </div>
                <div className="card-body">
                  {categoryPermissions.map(permission => (
                    <div key={permission.id} className="d-flex justify-content-between align-items-center mb-2 p-2 border rounded">
                      <div>
                        <div className="fw-bold">{permission.name}</div>
                        <small className="text-muted">{permission.description}</small>
                      </div>
                      <span className="badge bg-light text-dark">{permission.id}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create Role Modal */}
      {showCreateModal && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Create New Role</h5>
                <button 
                  className="btn-close"
                  onClick={() => setShowCreateModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label">Role Name</label>
                  <input 
                    type="text"
                    className="form-control"
                    value={newRole.name}
                    onChange={(e) => setNewRole({...newRole, name: e.target.value})}
                    placeholder="Enter role name"
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Description</label>
                  <textarea 
                    className="form-control"
                    rows={3}
                    value={newRole.description}
                    onChange={(e) => setNewRole({...newRole, description: e.target.value})}
                    placeholder="Enter role description"
                  ></textarea>
                </div>
                <div className="mb-3">
                  <label className="form-label">Permissions</label>
                  <div className="border rounded p-3" style={{ maxHeight: '200px', overflowY: 'auto' }}>
                    {permissions.map(permission => (
                      <div key={permission.id} className="form-check">
                        <input 
                          className="form-check-input"
                          type="checkbox"
                          id={`perm-${permission.id}`}
                          checked={newRole.permissions.includes(permission.name.toLowerCase().replace(' ', '_'))}
                          onChange={(e) => {
                            const permissionKey = permission.name.toLowerCase().replace(' ', '_');
                            if (e.target.checked) {
                              setNewRole({...newRole, permissions: [...newRole.permissions, permissionKey]});
                            } else {
                              setNewRole({...newRole, permissions: newRole.permissions.filter(p => p !== permissionKey)});
                            }
                          }}
                        />
                        <label className="form-check-label" htmlFor={`perm-${permission.id}`}>
                          {permission.name}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button 
                  className="btn btn-secondary"
                  onClick={() => setShowCreateModal(false)}
                >
                  Cancel
                </button>
                <button 
                  className="btn btn-primary"
                  onClick={handleCreateRole}
                >
                  Create Role
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RolesPermissionsPage;
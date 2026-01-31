import React from 'react';
import LeadsTable from './LeadsTable';

const LeadsPage: React.FC = () => {
  return (
    <div className="container-fluid">
      <h1 className="h3 mb-4 text-gray-800">Leads Management</h1>
      <LeadsTable />
    </div>
  );
};

export default LeadsPage;

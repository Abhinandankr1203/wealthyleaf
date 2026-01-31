import React from 'react';

interface Activity {
  id: number;
  type: string;
  description: string;
  time: string;
}

const RecentActivity = () => {
  const activities: Activity[] = [
    { id: 1, type: 'new-client', description: 'New client registered: John Doe', time: '2 hours ago' },
    { id: 2, type: 'new-lead', description: 'New lead added: Lead One', time: '5 hours ago' },
    { id: 3, type: 'trade', description: 'High-value trade executed for Jane Smith', time: '1 day ago' },
    { id: 4, type: 'new-client', description: 'New client registered: David Williams', time: '2 days ago' },
  ];

  const getIcon = (type: string) => {
    switch (type) {
      case 'new-client':
        return <i className="fas fa-user-plus text-success"></i>;
      case 'new-lead':
        return <i className="fas fa-star text-warning"></i>;
      case 'trade':
        return <i className="fas fa-chart-line text-info"></i>;
      default:
        return null;
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-semibold mb-4">Recent Activity</h2>
      <ul className="divide-y divide-gray-200">
        {activities.map((activity) => (
          <li key={activity.id} className="py-4 flex">
            <div className="mr-4">{getIcon(activity.type)}</div>
            <div className="flex-1">
              <p className="text-gray-800">{activity.description}</p>
              <p className="text-sm text-gray-500">{activity.time}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RecentActivity;
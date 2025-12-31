import React from 'react';
import { StatCard } from '../StatCard';

export function StatsRow({ stats }) {
  const defaultStats = [
    { label: 'Total Items', value: '24', subtext: 'This section' },
    { label: 'New', value: '8', subtext: 'Last 7 days' },
    { label: 'Pending', value: '5', subtext: 'Action required' },
    { label: 'Completed', value: '11', subtext: 'This month' },
  ];

  const displayStats = stats || defaultStats;

  return (
    <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
      {displayStats.map((stat, index) => (
        <StatCard
          key={index}
          label={stat.label}
          value={stat.value}
          subtext={stat.subtext}
          trend={stat.trend}
        />
      ))}
    </div>
  );
}

export default StatsRow;

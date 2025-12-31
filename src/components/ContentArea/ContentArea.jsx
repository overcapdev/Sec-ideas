import React from 'react';
import { colors } from '../../theme';
import { ContentHeader } from './ContentHeader';
import { StatsRow } from './StatsRow';
import { PlaceholderContent } from './PlaceholderContent';

export function ContentArea({ currentNav, currentSubNav, activeNav, activeSubNav, stats }) {
  const title = currentSubNav?.label || currentNav?.label || 'Dashboard';
  const breadcrumb = activeNav && activeSubNav ? `${activeNav} → ${activeSubNav}` : null;

  return (
    <div
      style={{
        flex: 1,
        padding: '2rem',
        overflowY: 'auto',
        background: colors.midnight,
      }}
    >
      <ContentHeader title={title} breadcrumb={breadcrumb} />
      <StatsRow stats={stats} />
      <PlaceholderContent
        title={title}
        icon={currentSubNav?.icon}
      />
    </div>
  );
}

export default ContentArea;

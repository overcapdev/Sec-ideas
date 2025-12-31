import React from 'react';
import { Settings } from 'lucide-react';
import { colors } from '../../theme';

export function UserProfile({ name = 'John Smith', company = 'Acme Capital', initials }) {
  const displayInitials = initials || name.split(' ').map(n => n[0]).join('');

  return (
    <div
      style={{
        padding: '1rem 1.25rem',
        borderTop: '1px solid rgba(255,255,255,0.05)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: '50%',
            background: colors.gold,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: colors.midnight,
            fontWeight: 600,
            fontSize: '0.8rem',
          }}
        >
          {displayInitials}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: '0.8rem', fontWeight: 500 }}>{name}</div>
          <div style={{ fontSize: '0.65rem', color: colors.pewter }}>
            {company}
          </div>
        </div>
        <Settings
          size={16}
          style={{ color: colors.pewter, cursor: 'pointer' }}
        />
      </div>
    </div>
  );
}

export default UserProfile;

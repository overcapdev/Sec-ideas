import React, { useState } from 'react';
import { colors } from '../../theme';

export function SubNavItem({ item, isActive, onClick }) {
  const [isHovered, setIsHovered] = useState(false);
  const Icon = item.icon;

  const getBackground = () => {
    if (isActive) return 'rgba(201,169,98,0.1)';
    if (isHovered) return 'rgba(255,255,255,0.02)';
    return 'transparent';
  };

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0.55rem 1.25rem 0.55rem 2.75rem',
        cursor: 'pointer',
        background: getBackground(),
        transition: 'all 0.15s',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
        {Icon && (
          <Icon
            size={13}
            style={{ color: isActive ? colors.gold : colors.pewter }}
          />
        )}
        <span
          style={{
            fontSize: '0.75rem',
            color: isActive ? colors.gold : colors.silver,
          }}
        >
          {item.label}
        </span>
      </div>
      {item.count !== undefined && (
        <span
          style={{
            fontSize: '0.65rem',
            color: isActive ? colors.gold : colors.pewter,
            background: isActive ? colors.goldMuted : 'rgba(255,255,255,0.05)',
            padding: '0.1rem 0.4rem',
            borderRadius: '2px',
          }}
        >
          {item.count}
        </span>
      )}
    </div>
  );
}

export default SubNavItem;

import React from 'react';
import { ChevronDown } from 'lucide-react';
import { colors } from '../../theme';
import { SubNavItem } from './SubNavItem';

export function NavItem({
  item,
  isActive,
  isExpanded,
  activeSubNav,
  onToggle,
  onSubNavClick,
}) {
  const Icon = item.icon;

  return (
    <div>
      <div
        onClick={onToggle}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0.7rem 1.25rem',
          cursor: 'pointer',
          background: isActive && !isExpanded ? colors.slate : 'transparent',
          borderLeft: isActive
            ? `2px solid ${colors.gold}`
            : '2px solid transparent',
          transition: 'all 0.2s',
          marginBottom: '1px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Icon
            size={16}
            style={{ color: isActive ? colors.gold : colors.pewter }}
          />
          <span
            style={{
              fontSize: '0.8rem',
              color: isActive ? colors.ivory : colors.silver,
            }}
          >
            {item.label}
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          {item.badge && (
            <span
              style={{
                background: colors.gold,
                color: colors.midnight,
                padding: '0.1rem 0.4rem',
                borderRadius: '2px',
                fontSize: '0.6rem',
                fontWeight: 600,
              }}
            >
              {item.badge}
            </span>
          )}
          {item.sub && (
            <ChevronDown
              size={12}
              style={{
                color: colors.pewter,
                transform: isExpanded ? 'rotate(180deg)' : 'none',
                transition: 'transform 0.2s',
              }}
            />
          )}
        </div>
      </div>

      {item.sub && isExpanded && (
        <div
          style={{
            background: 'rgba(0,0,0,0.2)',
            borderLeft: '2px solid rgba(201,169,98,0.3)',
            marginLeft: '2px',
          }}
        >
          {item.sub.map((sub) => (
            <SubNavItem
              key={sub.id}
              item={sub}
              isActive={activeSubNav === sub.id}
              onClick={() => onSubNavClick(sub.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default NavItem;

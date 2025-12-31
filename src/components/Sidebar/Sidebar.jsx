import React from 'react';
import { colors } from '../../theme';
import { Logo } from './Logo';
import { NavItem } from './NavItem';
import { UserProfile } from './UserProfile';

export function Sidebar({
  navItems,
  activeNav,
  activeSubNav,
  expandedNav,
  onNavClick,
  onSubNavClick,
  user,
}) {
  return (
    <div
      style={{
        width: '280px',
        background: colors.charcoal,
        borderRight: '1px solid rgba(255,255,255,0.05)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Logo />

      <nav style={{ flex: 1, padding: '0.5rem 0', overflowY: 'auto' }}>
        {navItems.map((item) => (
          <NavItem
            key={item.id}
            item={item}
            isActive={activeNav === item.id}
            isExpanded={expandedNav.includes(item.id)}
            activeSubNav={activeSubNav}
            onToggle={() => onNavClick(item)}
            onSubNavClick={(subId) => onSubNavClick(item.id, subId)}
          />
        ))}
      </nav>

      <UserProfile
        name={user?.name}
        company={user?.company}
        initials={user?.initials}
      />
    </div>
  );
}

export default Sidebar;

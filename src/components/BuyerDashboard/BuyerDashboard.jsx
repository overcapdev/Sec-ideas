import React, { useState, useCallback } from 'react';
import { colors } from '../../theme';
import { navItems } from '../../data/navItems';
import { Sidebar } from '../Sidebar';
import { TopBar } from '../TopBar';
import { ContentArea } from '../ContentArea';

export function BuyerDashboard() {
  const [activeNav, setActiveNav] = useState('opportunities');
  const [activeSubNav, setActiveSubNav] = useState('inbox');
  const [expandedNav, setExpandedNav] = useState(['opportunities']);

  const currentNav = navItems.find((n) => n.id === activeNav);
  const currentSubNav = currentNav?.sub?.find((s) => s.id === activeSubNav);

  const user = {
    name: 'John Smith',
    company: 'Acme Capital',
    initials: 'JS',
  };

  const handleNavClick = useCallback((item) => {
    setActiveNav(item.id);
    if (item.sub) {
      setExpandedNav((prev) =>
        prev.includes(item.id)
          ? prev.filter((x) => x !== item.id)
          : [...prev, item.id]
      );
      if (!expandedNav.includes(item.id)) {
        setActiveSubNav(item.sub[0].id);
      }
    } else {
      setActiveSubNav(null);
    }
  }, [expandedNav]);

  const handleSubNavClick = useCallback((navId, subId) => {
    setActiveNav(navId);
    setActiveSubNav(subId);
  }, []);

  const handleQuickBid = useCallback(() => {
    // Quick bid action handler
    console.log('Quick Bid clicked');
  }, []);

  return (
    <div
      style={{
        display: 'flex',
        minHeight: '100vh',
        background: colors.midnight,
        color: colors.ivory,
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      <Sidebar
        navItems={navItems}
        activeNav={activeNav}
        activeSubNav={activeSubNav}
        expandedNav={expandedNav}
        onNavClick={handleNavClick}
        onSubNavClick={handleSubNavClick}
        user={user}
      />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <TopBar onQuickBid={handleQuickBid} />
        <ContentArea
          currentNav={currentNav}
          currentSubNav={currentSubNav}
          activeNav={activeNav}
          activeSubNav={activeSubNav}
        />
      </div>
    </div>
  );
}

export default BuyerDashboard;

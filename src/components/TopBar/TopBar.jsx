import React from 'react';
import { Search, Bell } from 'lucide-react';
import { colors } from '../../theme';

export function TopBar({ onQuickBid }) {
  return (
    <div
      style={{
        padding: '0.85rem 2rem',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: colors.charcoal,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1rem',
          flex: 1,
          maxWidth: '400px',
        }}
      >
        <div style={{ position: 'relative', flex: 1 }}>
          <Search
            size={16}
            style={{
              position: 'absolute',
              left: '0.75rem',
              top: '50%',
              transform: 'translateY(-50%)',
              color: colors.pewter,
            }}
          />
          <input
            type="text"
            placeholder="Search funds, GPs, deals..."
            style={{
              width: '100%',
              background: colors.slate,
              border: '1px solid rgba(255,255,255,0.05)',
              color: colors.ivory,
              padding: '0.6rem 0.75rem 0.6rem 2.5rem',
              fontSize: '0.8rem',
              outline: 'none',
            }}
          />
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <button
          style={{
            background: 'transparent',
            border: 'none',
            color: colors.silver,
            cursor: 'pointer',
            position: 'relative',
          }}
        >
          <Bell size={18} />
          <span
            style={{
              position: 'absolute',
              top: -2,
              right: -2,
              width: 8,
              height: 8,
              background: colors.gold,
              borderRadius: '50%',
            }}
          />
        </button>
        <button
          onClick={onQuickBid}
          style={{
            background: colors.gold,
            border: 'none',
            color: colors.midnight,
            padding: '0.55rem 1.25rem',
            fontSize: '0.7rem',
            fontWeight: 600,
            cursor: 'pointer',
            letterSpacing: '0.05em',
          }}
        >
          Quick Bid
        </button>
      </div>
    </div>
  );
}

export default TopBar;

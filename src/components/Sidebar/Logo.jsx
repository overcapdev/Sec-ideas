import React from 'react';
import { colors } from '../../theme';

export function Logo() {
  return (
    <div
      style={{
        padding: '1.5rem',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
      }}
    >
      <div
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: '1.4rem',
          fontWeight: 400,
        }}
      >
        secondaries<span style={{ color: colors.gold }}>.io</span>
      </div>
      <div
        style={{
          fontSize: '0.65rem',
          color: colors.pewter,
          marginTop: '0.25rem',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
        }}
      >
        Buyer Portal
      </div>
    </div>
  );
}

export default Logo;

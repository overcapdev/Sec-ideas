import React from 'react';
import { colors } from '../../theme';

export function StatCard({ label, value, subtext, trend }) {
  return (
    <div
      style={{
        background: colors.charcoal,
        border: '1px solid rgba(255,255,255,0.05)',
        padding: '1.25rem',
        flex: 1,
      }}
    >
      <div
        style={{
          fontSize: '0.65rem',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          color: colors.pewter,
          marginBottom: '0.5rem',
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontSize: '1.75rem',
          fontFamily: "'Cormorant Garamond', serif",
          color: colors.ivory,
        }}
      >
        {value}
      </div>
      {subtext && (
        <div
          style={{
            fontSize: '0.75rem',
            color: colors.pewter,
            marginTop: '0.25rem',
          }}
        >
          {subtext}
        </div>
      )}
      {trend && (
        <div
          style={{
            fontSize: '0.7rem',
            color: colors.success,
            marginTop: '0.25rem',
          }}
        >
          ↑ {trend}
        </div>
      )}
    </div>
  );
}

export default StatCard;

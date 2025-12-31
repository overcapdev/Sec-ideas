import React from 'react';
import { colors } from '../../theme';

export function PlaceholderContent({ title, icon: Icon, description }) {
  return (
    <div
      style={{
        background: colors.charcoal,
        border: '1px solid rgba(255,255,255,0.05)',
        padding: '3rem',
        textAlign: 'center',
      }}
    >
      {Icon && (
        <Icon
          size={48}
          style={{ color: colors.gold, marginBottom: '1rem', opacity: 0.5 }}
        />
      )}
      <h3
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: '1.25rem',
          marginBottom: '0.5rem',
        }}
      >
        {title}
      </h3>
      <p
        style={{
          color: colors.pewter,
          fontSize: '0.85rem',
          maxWidth: '400px',
          margin: '0 auto',
        }}
      >
        {description ||
          'Content for this section will be displayed here. Select a sub-menu item from the sidebar to navigate.'}
      </p>
    </div>
  );
}

export default PlaceholderContent;

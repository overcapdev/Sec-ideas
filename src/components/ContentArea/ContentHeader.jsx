import React from 'react';
import { colors } from '../../theme';

export function ContentHeader({ title, breadcrumb }) {
  return (
    <div style={{ marginBottom: '2rem' }}>
      <h1
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: '1.75rem',
          fontWeight: 400,
          marginBottom: '0.25rem',
        }}
      >
        {title}
      </h1>
      {breadcrumb && (
        <p style={{ color: colors.pewter, fontSize: '0.85rem' }}>{breadcrumb}</p>
      )}
    </div>
  );
}

export default ContentHeader;

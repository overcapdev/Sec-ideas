import React from 'react';
import { colors } from '../../theme';

const variants = {
  default: { bg: colors.slate, color: colors.silver },
  gold: { bg: colors.goldMuted, color: colors.gold },
  success: { bg: colors.successMuted, color: colors.success },
  warning: { bg: colors.warningMuted, color: colors.warning },
  error: { bg: colors.errorMuted, color: colors.error },
  info: { bg: colors.infoMuted, color: colors.info },
};

export function Badge({ children, variant = 'default' }) {
  const style = variants[variant] || variants.default;

  return (
    <span
      style={{
        background: style.bg,
        color: style.color,
        padding: '0.25rem 0.6rem',
        borderRadius: '2px',
        fontSize: '0.65rem',
        fontWeight: 500,
        letterSpacing: '0.05em',
        textTransform: 'uppercase',
        whiteSpace: 'nowrap',
      }}
    >
      {children}
    </span>
  );
}

export default Badge;

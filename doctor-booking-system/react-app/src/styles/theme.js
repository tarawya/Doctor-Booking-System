/**
 * Healthcare Design Tokens for Inline Styling
 * Soft, comfortable white & sky-blue clinical palette.
 */
export const theme = {
  colors: {
    canvas: '#FFFFFF',
    canvasMuted: '#FAFBFD',
    surfaceBlue: '#F0F7FF',
    surfaceBlueHover: '#E0F2FE',
    primary: '#0284C7',
    primaryDark: '#0369A1',
    ink: '#0F172A',
    inkSecondary: '#475569',
    inkMuted: '#64748B',
    border: '#E5ECF4',
    borderBlue: '#BAE6FD',
    successText: '#15803D',
    successBg: '#F0FDF4',
    dangerText: '#B91C1C',
    dangerBg: '#FEF2F2',
    warningText: '#B45309',
    warningBg: '#FFFBEB',
  },
  radii: {
    sm: '10px',
    md: '16px',
    lg: '20px',
  },
  fonts: {
    display: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif",
    body: "'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif",
    mono: "'JetBrains Mono', ui-monospace, monospace",
  },
};

export const inlineStyles = {
  sectionEyebrow: {
    fontFamily: theme.fonts.body,
    fontSize: '0.8125rem',
    fontWeight: 600,
    color: theme.colors.primary,
    letterSpacing: '0.025em',
    marginBottom: '6px',
  },
  cardSurface: {
    backgroundColor: theme.colors.canvas,
    border: `1px solid ${theme.colors.border}`,
    borderRadius: theme.radii.md,
    padding: '26px',
    boxShadow: '0 2px 8px rgba(15, 23, 42, 0.03), 0 1px 2px rgba(15, 23, 42, 0.02)',
  },
  calloutSurface: {
    backgroundColor: theme.colors.surfaceBlue,
    border: `1px solid ${theme.colors.borderBlue}`,
    borderRadius: theme.radii.md,
    padding: '22px 26px',
  },
  monoMetric: {
    fontFamily: theme.fonts.mono,
    fontVariantNumeric: 'tabular-nums',
  },
};

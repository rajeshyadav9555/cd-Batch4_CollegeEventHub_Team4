// Color Scheme & Design System
export const colors = {
  // Primary Colors
  primary: '#6366f1',      // Indigo
  primaryLight: '#818cf8',
  primaryDark: '#4f46e5',
  
  // Secondary Colors
  secondary: '#8b5cf6',    // Violet
  secondaryLight: '#a78bfa',
  
  // Success
  success: '#10b981',
  successLight: '#6ee7b7',
  successBg: '#ecfdf5',
  
  // Danger
  danger: '#ef4444',
  dangerLight: '#fca5a5',
  dangerBg: '#fef2f2',
  
  // Warning
  warning: '#f59e0b',
  warningLight: '#fcd34d',
  warningBg: '#fffbeb',
  
  // Info
  info: '#0ea5e9',
  infoLight: '#7dd3fc',
  infoBg: '#f0f9ff',
  
  // Neutral
  white: '#ffffff',
  black: '#000000',
  gray50: '#f9fafb',
  gray100: '#f3f4f6',
  gray200: '#e5e7eb',
  gray300: '#d1d5db',
  gray400: '#9ca3af',
  gray500: '#6b7280',
  gray600: '#4b5563',
  gray700: '#374151',
  gray800: '#1f2937',
  gray900: '#111827',
  
  // Background
  bg: '#f8f9fa',
  bgHover: '#f3f4f6',
  
  // Text
  text: '#111827',
  textSecondary: '#6b7280',
  textMuted: '#9ca3af',
  
  // Border
  border: '#e5e7eb',
  borderLight: '#f3f4f6',
};

export const gradients = {
  primaryGradient: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.secondary} 100%)`,
  successGradient: `linear-gradient(135deg, ${colors.success} 0%, ${colors.successLight} 100%)`,
  warningGradient: `linear-gradient(135deg, ${colors.warning} 0%, ${colors.warningLight} 100%)`,
};

export const shadows = {
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
  '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
};

export const transitions = {
  fast: '0.15s ease-in-out',
  base: '0.3s ease-in-out',
  slow: '0.5s ease-in-out',
};

import React from 'react';
import { Shapes, Typography } from '../../tokens';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  leftIcon,
  rightIcon,
  children,
  style,
  className = '',
  ...props
}) => {
  const getPadding = () => {
    if (size === 'sm') return '6px 12px';
    if (size === 'lg') return '14px 28px';
    return '10px 20px';
  };

  const getFontSize = () => {
    if (size === 'sm') return '14px';
    if (size === 'lg') return '18px';
    return '16px';
  };

  const baseStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: Typography.fontFamily,
    fontSize: getFontSize(),
    fontWeight: '600',
    padding: getPadding(),
    borderRadius: Shapes.borderRadius.DEFAULT,
    border: 'none',
    cursor: disabled || loading ? 'not-allowed' : 'pointer',
    transition: 'all 0.15s ease-in-out',
    opacity: disabled ? 0.6 : 1,
    outline: 'none',
    gap: '8px',
    height: size === 'lg' ? '48px' : '40px',
  };

  const variantStyles: Record<string, React.CSSProperties> = {
    primary: {
      backgroundColor: 'var(--color-primary-container, #00cc66)',
      color: 'var(--color-on-primary-container, #004f24)',
    },
    secondary: {
      backgroundColor: 'var(--color-surface-container-high, #e8e8ea)',
      color: 'var(--color-on-surface, #1a1c1e)',
    },
    outline: {
      backgroundColor: 'transparent',
      border: '1.5px solid var(--color-outline, #6c7b6c)',
      color: 'var(--color-primary, #006d34)',
    },
    danger: {
      backgroundColor: 'var(--color-error, #ba1a1a)',
      color: '#ffffff',
    },
    ghost: {
      backgroundColor: 'transparent',
      color: 'var(--color-on-surface-variant, #3c4a3d)',
    },
  };

  return (
    <button
      style={{ ...baseStyle, ...variantStyles[variant], ...style }}
      disabled={disabled || loading}
      className={`fooddash-btn ${className}`}
      {...props}
    >
      {loading ? (
        <span className="spinner" style={spinnerStyle}></span>
      ) : (
        <>
          {leftIcon && <span style={{ display: 'inline-flex' }}>{leftIcon}</span>}
          {children}
          {rightIcon && <span style={{ display: 'inline-flex' }}>{rightIcon}</span>}
        </>
      )}
    </button>
  );
};

const spinnerStyle: React.CSSProperties = {
  width: '18px',
  height: '18px',
  border: '2px solid rgba(0,0,0,0.1)',
  borderTopColor: 'currentColor',
  borderRadius: '50%',
  animation: 'spin 0.8s linear infinite',
};

// Inject critical spinner animation keyframe into document once
if (typeof document !== 'undefined') {
  const styleEl = document.createElement('style');
  styleEl.innerHTML = `
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
  `;
  document.head.appendChild(styleEl);
}

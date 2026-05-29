import React, { forwardRef } from 'react';
import { Shapes, Typography } from '../../tokens';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    { label, error, helperText, leadingIcon, trailingIcon, style, className = '', ...props },
    ref,
  ) => {
    const hasError = !!error;

    const containerStyle: React.CSSProperties = {
      display: 'flex',
      flexDirection: 'column',
      fontFamily: Typography.fontFamily,
      width: '100%',
      marginBottom: '16px',
    };

    const labelStyle: React.CSSProperties = {
      fontSize: '14px',
      fontWeight: '600',
      color: hasError ? 'var(--color-error)' : 'var(--color-on-surface-variant)',
      marginBottom: '6px',
    };

    const wrapperStyle: React.CSSProperties = {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      borderRadius: Shapes.borderRadius.DEFAULT,
      border: `1.5px solid ${hasError ? 'var(--color-error)' : 'var(--color-outline-variant)'}`,
      backgroundColor: 'var(--color-surface-container-lowest, #ffffff)',
      transition: 'border-color 0.15s ease-in-out',
      overflow: 'hidden',
    };

    const inputStyle: React.CSSProperties = {
      width: '100%',
      height: '44px',
      padding: `0px 14px 0px ${leadingIcon ? '40px' : '14px'}`,
      paddingRight: trailingIcon ? '40px' : '14px',
      border: 'none',
      backgroundColor: 'transparent',
      fontFamily: Typography.fontFamily,
      fontSize: '16px',
      color: 'var(--color-on-surface)',
      outline: 'none',
      boxSizing: 'border-box',
    };

    const iconStyle = (position: 'left' | 'right'): React.CSSProperties => ({
      position: 'absolute',
      [position]: '12px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--color-on-surface-variant)',
      pointerEvents: 'none',
    });

    const infoStyle: React.CSSProperties = {
      fontSize: '12px',
      marginTop: '4px',
      color: hasError ? 'var(--color-error)' : 'var(--color-on-surface-variant)',
    };

    return (
      <div style={containerStyle} className={className}>
        {label && <label style={labelStyle}>{label}</label>}
        <div style={wrapperStyle}>
          {leadingIcon && <div style={iconStyle('left')}>{leadingIcon}</div>}
          <input ref={ref} style={{ ...inputStyle, ...style }} {...props} />
          {trailingIcon && <div style={iconStyle('right')}>{trailingIcon}</div>}
        </div>
        {(error || helperText) && <span style={infoStyle}>{error || helperText}</span>}
      </div>
    );
  },
);

Input.displayName = 'Input';

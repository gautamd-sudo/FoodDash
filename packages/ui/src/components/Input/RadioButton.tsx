import React, { forwardRef } from 'react';
import { Typography } from '../../tokens';

export interface RadioButtonProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  'type'
> {
  label?: string;
  error?: boolean;
}

export const RadioButton = forwardRef<HTMLInputElement, RadioButtonProps>(
  ({ label, error = false, style, className = '', ...props }, ref) => {
    const containerStyle: React.CSSProperties = {
      display: 'inline-flex',
      alignItems: 'center',
      cursor: props.disabled ? 'not-allowed' : 'pointer',
      fontFamily: Typography.fontFamily,
      fontSize: '16px',
      userSelect: 'none',
      gap: '8px',
    };

    const inputStyle: React.CSSProperties = {
      width: '18px',
      height: '18px',
      accentColor: 'var(--color-primary, #006d34)',
      cursor: props.disabled ? 'not-allowed' : 'pointer',
      border: `1.5px solid ${error ? 'var(--color-error)' : 'var(--color-outline)'}`,
      borderRadius: '50%',
    };

    return (
      <label style={containerStyle} className={className}>
        <input ref={ref} type="radio" style={{ ...inputStyle, ...style }} {...props} />
        {label && <span style={{ color: 'var(--color-on-surface)' }}>{label}</span>}
      </label>
    );
  },
);

RadioButton.displayName = 'RadioButton';

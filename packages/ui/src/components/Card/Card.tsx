import React from 'react';
import { Shapes } from '../../tokens';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  elevation?: 0 | 1 | 2;
  borderRadius?: 'DEFAULT' | 'md' | 'lg' | 'full';
}

export const Card: React.FC<CardProps> = ({
  elevation = 1,
  borderRadius = 'DEFAULT',
  children,
  style,
  className = '',
  ...props
}) => {
  const getShadow = () => {
    if (elevation === 0) return 'none';
    if (elevation === 2) return '0px 12px 24px rgba(0, 0, 0, 0.12)';
    return '0px 2px 4px rgba(0, 0, 0, 0.05)';
  };

  const getBorder = () => {
    if (elevation === 0) return '1px solid var(--color-outline-variant, #bbcbba)';
    return '1px solid var(--color-outline-variant, #bbcbba)';
  };

  const cardStyle: React.CSSProperties = {
    backgroundColor: 'var(--color-surface-container-lowest, #ffffff)',
    borderRadius: Shapes.borderRadius[borderRadius],
    border: getBorder(),
    boxShadow: getShadow(),
    padding: '16px',
    boxSizing: 'border-box',
    ...style,
  };

  return (
    <div style={cardStyle} className={className} {...props}>
      {children}
    </div>
  );
};

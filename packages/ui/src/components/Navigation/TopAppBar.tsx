import React from 'react';
import { Typography } from '../Typography/Typography';

export interface TopAppBarProps {
  title?: string;
  leftAction?: React.ReactNode;
  rightAction?: React.ReactNode;
  style?: React.CSSProperties;
}

export const TopAppBar: React.FC<TopAppBarProps> = ({
  title = 'FoodDash',
  leftAction,
  rightAction,
  style,
}) => {
  const containerStyle: React.CSSProperties = {
    width: '100%',
    height: '56px',
    backgroundColor: 'var(--color-surface, #f9f9fc)',
    borderBottom: '1px solid var(--color-outline-variant, #bbcbba)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0 16px',
    boxSizing: 'border-box',
    position: 'sticky',
    top: 0,
    zIndex: 90,
    ...style,
  };

  const actionStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    color: 'var(--color-primary, #006d34)',
  };

  return (
    <header style={containerStyle}>
      <div style={actionStyle}>
        {leftAction || (
          <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>
            menu
          </span>
        )}
      </div>

      <Typography
        variant="headline-sm"
        as="h1"
        style={{ color: 'var(--color-primary)', fontWeight: 'bold' }}
      >
        {title}
      </Typography>

      <div style={actionStyle}>
        {rightAction || (
          <div
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              backgroundColor: 'var(--color-surface-container-high)',
              overflow: 'hidden',
            }}
          >
            <span
              className="material-symbols-outlined"
              style={{ fontSize: '32px', color: 'var(--color-on-surface-variant)' }}
            >
              account_circle
            </span>
          </div>
        )}
      </div>
    </header>
  );
};

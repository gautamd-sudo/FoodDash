import React from 'react';
import { Typography } from '../Typography/Typography';

export interface BottomNavItem {
  id: string;
  label: string;
  icon: string;
  onClick?: () => void;
}

export interface BottomNavBarProps {
  activeId: string;
  items: BottomNavItem[];
}

export const BottomNavBar: React.FC<BottomNavBarProps> = ({ activeId, items }) => {
  const containerStyle: React.CSSProperties = {
    position: 'fixed',
    bottom: 0,
    left: 0,
    width: '100%',
    height: '64px',
    backgroundColor: 'var(--color-surface, #f9f9fc)',
    borderTop: '1px solid var(--color-outline-variant, #bbcbba)',
    display: 'flex',
    justifyContent: 'space-around',
    alignItems: 'center',
    padding: '4px 16px 12px 16px', // safe area padding simulation
    boxSizing: 'border-box',
    boxShadow: '0px -2px 10px rgba(0,0,0,0.05)',
    zIndex: 100,
  };

  const itemStyle = (isActive: boolean): React.CSSProperties => ({
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    border: 'none',
    background: 'none',
    cursor: 'pointer',
    color: isActive ? 'var(--color-primary, #006d34)' : 'var(--color-on-surface-variant, #3c4a3d)',
    padding: '6px 16px',
    borderRadius: '16px',
    backgroundColor: isActive
      ? 'var(--color-primary-container, rgba(0, 204, 102, 0.15))'
      : 'transparent',
    transition: 'all 0.15s ease',
  });

  return (
    <nav style={containerStyle}>
      {items.map((item) => {
        const isActive = item.id === activeId;
        return (
          <button key={item.id} style={itemStyle(isActive)} onClick={item.onClick}>
            <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>
              {item.icon}
            </span>
            <Typography
              variant="label-sm"
              as="span"
              style={{ color: 'inherit', marginTop: '2px', fontWeight: isActive ? '600' : '500' }}
            >
              {item.label}
            </Typography>
          </button>
        );
      })}
    </nav>
  );
};

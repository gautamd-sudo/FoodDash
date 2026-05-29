import React from 'react';
import { Shapes, Typography } from '../../tokens';

export interface SearchBarProps extends React.InputHTMLAttributes<HTMLInputElement> {
  onFilterPress?: () => void;
  showFilter?: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  onFilterPress,
  showFilter = true,
  style,
  className = '',
  placeholder = 'Search...',
  ...props
}) => {
  const containerStyle: React.CSSProperties = {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    width: '100%',
    height: '56px',
    backgroundColor: 'var(--color-surface-container-lowest, #ffffff)',
    borderRadius: Shapes.borderRadius.md,
    border: '1.5px solid var(--color-outline-variant, #bbcbba)',
    boxShadow: '0px 2px 4px rgba(0,0,0,0.05)',
    boxSizing: 'border-box',
  };

  const searchIconStyle: React.CSSProperties = {
    position: 'absolute',
    left: '16px',
    color: 'var(--color-on-surface-variant, #3c4a3d)',
    fontSize: '24px',
    display: 'flex',
    alignItems: 'center',
    pointerEvents: 'none',
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    height: '100%',
    border: 'none',
    backgroundColor: 'transparent',
    paddingLeft: '52px',
    paddingRight: showFilter ? '52px' : '16px',
    fontSize: '16px',
    fontFamily: Typography.fontFamily,
    color: 'var(--color-on-surface, #1a1c1e)',
    outline: 'none',
  };

  const filterButtonStyle: React.CSSProperties = {
    position: 'absolute',
    right: '16px',
    background: 'none',
    border: 'none',
    color: 'var(--color-primary, #006d34)',
    cursor: 'pointer',
    fontSize: '24px',
    display: 'flex',
    alignItems: 'center',
    padding: 0,
  };

  return (
    <div style={containerStyle} className={className}>
      <span className="material-symbols-outlined" style={searchIconStyle}>
        search
      </span>
      <input type="text" style={{ ...inputStyle, ...style }} placeholder={placeholder} {...props} />
      {showFilter && (
        <button type="button" onClick={onFilterPress} style={filterButtonStyle}>
          <span className="material-symbols-outlined">tune</span>
        </button>
      )}
    </div>
  );
};

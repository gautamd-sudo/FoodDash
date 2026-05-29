import React from 'react';
import { Typography } from '../Typography/Typography';
import { Button } from '../Button/Button';

export interface EmptyStateProps {
  title: string;
  description: string;
  icon?: string;
  actionLabel?: string;
  onActionClick?: () => void;
  style?: React.CSSProperties;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  icon = 'inbox',
  actionLabel,
  onActionClick,
  style,
}) => {
  const containerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    padding: '48px 24px',
    backgroundColor: 'var(--color-surface-container-lowest, #ffffff)',
    borderRadius: '12px',
    border: '1.5px dashed var(--color-outline-variant, #bbcbba)',
    boxSizing: 'border-box',
    maxWidth: '500px',
    margin: '0 auto',
    ...style,
  };

  const iconContainerStyle: React.CSSProperties = {
    width: '64px',
    height: '64px',
    borderRadius: '50%',
    backgroundColor: 'var(--color-surface-container-high, #e8e8ea)',
    color: 'var(--color-on-surface-variant, #3c4a3d)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '16px',
  };

  return (
    <div style={containerStyle}>
      <div style={iconContainerStyle}>
        <span className="material-symbols-outlined" style={{ fontSize: '32px' }}>
          {icon}
        </span>
      </div>

      <Typography variant="headline-sm" as="h3" style={{ marginBottom: '8px' }}>
        {title}
      </Typography>

      <Typography
        variant="body-sm"
        style={{
          color: 'var(--color-on-surface-variant)',
          marginBottom: '24px',
          maxWidth: '320px',
        }}
      >
        {description}
      </Typography>

      {actionLabel && onActionClick && (
        <Button onClick={onActionClick} size="md">
          {actionLabel}
        </Button>
      )}
    </div>
  );
};

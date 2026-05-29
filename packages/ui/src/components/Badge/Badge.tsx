import React from 'react';
import { Shapes, Typography } from '../../tokens';
import { getStatusColorMap, getStatusLabel } from '@fooddash/shared';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  backgroundColor?: string;
  textColor?: string;
  borderColor?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  backgroundColor = 'var(--color-surface-container-high, #e8e8ea)',
  textColor = 'var(--color-on-surface, #1a1c1e)',
  borderColor = 'transparent',
  children,
  style,
  className = '',
  ...props
}) => {
  const badgeStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    padding: '4px 8px',
    borderRadius: Shapes.borderRadius.full,
    fontSize: '12px',
    fontWeight: '500',
    fontFamily: Typography.fontFamily,
    backgroundColor,
    color: textColor,
    border: borderColor !== 'transparent' ? `1px solid ${borderColor}` : 'none',
    lineHeight: '1',
    ...style,
  };

  return (
    <span style={badgeStyle} className={className} {...props}>
      {children}
    </span>
  );
};

export interface StatusBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  status: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, ...props }) => {
  const colors = getStatusColorMap(status);
  const label = getStatusLabel(status);

  return (
    <Badge
      backgroundColor={colors.bg}
      textColor={colors.text}
      borderColor={colors.border}
      {...props}
    >
      {label}
    </Badge>
  );
};

import React from 'react';
import { Card } from './Card';
import { Typography } from '../Typography/Typography';
import { Button } from '../Button/Button';

export interface MenuItemCardProps {
  id: string;
  name: string;
  description: string;
  priceText: string;
  imageUrl?: string;
  onAddPress?: () => void;
  isAvailable?: boolean;
}

export const MenuItemCard: React.FC<MenuItemCardProps> = ({
  name,
  description,
  priceText,
  imageUrl,
  onAddPress,
  isAvailable = true,
}) => {
  const containerStyle: React.CSSProperties = {
    display: 'flex',
    padding: '16px',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '16px',
    width: '100%',
    opacity: isAvailable ? 1 : 0.6,
  };

  const textContainerStyle: React.CSSProperties = {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  };

  const imageContainerStyle: React.CSSProperties = {
    position: 'relative',
    width: '90px',
    height: '90px',
    borderRadius: '8px',
    overflow: 'hidden',
    backgroundColor: 'var(--color-surface-container, #eeeef0)',
    flexShrink: 0,
  };

  const imgStyle: React.CSSProperties = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  };

  return (
    <Card style={containerStyle}>
      <div style={textContainerStyle}>
        <Typography variant="label-md" as="h4">
          {name}
        </Typography>
        <Typography
          variant="body-sm"
          style={{ color: 'var(--color-on-surface-variant)', lineHeight: '18px' }}
        >
          {description}
        </Typography>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: '8px',
          }}
        >
          <Typography variant="label-md" style={{ color: 'var(--color-primary)' }}>
            {priceText}
          </Typography>
          {!imageUrl && isAvailable && onAddPress && (
            <Button size="sm" onClick={onAddPress}>
              Add
            </Button>
          )}
        </div>
      </div>
      {imageUrl && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
          <div style={imageContainerStyle}>
            <img src={imageUrl} alt={name} style={imgStyle} />
          </div>
          {isAvailable && onAddPress && (
            <Button
              size="sm"
              style={{ width: '70px', padding: '4px 8px', height: '28px' }}
              onClick={onAddPress}
            >
              Add
            </Button>
          )}
        </div>
      )}
    </Card>
  );
};

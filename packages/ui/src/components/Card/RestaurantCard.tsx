import React from 'react';
import { Card } from './Card';
import { Typography } from '../Typography/Typography';

export interface RestaurantCardProps {
  id: string;
  name: string;
  imageUrl: string;
  rating: number;
  tags: string[];
  etaText: string;
  deliveryFeeText: string;
  priceRangeText?: string;
  onPress?: () => void;
}

export const RestaurantCard: React.FC<RestaurantCardProps> = ({
  name,
  imageUrl,
  rating,
  tags,
  etaText,
  deliveryFeeText,
  priceRangeText = '$$',
  onPress,
}) => {
  const containerStyle: React.CSSProperties = {
    cursor: onPress ? 'pointer' : 'default',
    overflow: 'hidden',
    padding: 0,
    width: '100%',
  };

  const imageContainerStyle: React.CSSProperties = {
    position: 'relative',
    width: '100%',
    paddingBottom: '56.25%', // 16:9 ratio
    overflow: 'hidden',
    backgroundColor: 'var(--color-surface-container, #eeeef0)',
  };

  const imgStyle: React.CSSProperties = {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  };

  const badgeStyle: React.CSSProperties = {
    position: 'absolute',
    top: '12px',
    right: '12px',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    backdropFilter: 'blur(4px)',
    padding: '4px 8px',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.08)',
  };

  const starStyle: React.CSSProperties = {
    color: '#FF9800',
    fontSize: '16px',
  };

  const infoStyle: React.CSSProperties = {
    padding: '16px',
  };

  const headerStyle: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: '8px',
  };

  const metaStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    color: 'var(--color-on-surface-variant, #3c4a3d)',
    fontSize: '14px',
  };

  const metaItemStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
  };

  return (
    <Card onClick={onPress} style={containerStyle}>
      <div style={imageContainerStyle}>
        <img src={imageUrl} alt={name} style={imgStyle} />
        <div style={badgeStyle}>
          <span className="material-symbols-outlined" style={starStyle}>
            star
          </span>
          <Typography variant="label-md" as="span" style={{ color: '#1a1c1e' }}>
            {rating.toFixed(1)}
          </Typography>
        </div>
      </div>
      <div style={infoStyle}>
        <div style={headerStyle}>
          <Typography variant="headline-sm" as="h4">
            {name}
          </Typography>
          <Typography
            variant="body-sm"
            as="span"
            style={{ color: 'var(--color-on-surface-variant)' }}
          >
            {priceRangeText} • {tags.slice(0, 2).join(', ')}
          </Typography>
        </div>
        <div style={metaStyle}>
          <div style={metaItemStyle}>
            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>
              schedule
            </span>
            <span>{etaText}</span>
          </div>
          <div style={metaItemStyle}>
            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>
              delivery_dining
            </span>
            <span>{deliveryFeeText}</span>
          </div>
        </div>
      </div>
    </Card>
  );
};

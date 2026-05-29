import React from 'react';

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'circle' | 'rect' | 'text';
  width?: string | number;
  height?: string | number;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  variant = 'rect',
  width,
  height,
  style,
  className = '',
  ...props
}) => {
  const getBorderRadius = () => {
    if (variant === 'circle') return '50%';
    if (variant === 'text') return '4px';
    return '8px';
  };

  const getStyle = (): React.CSSProperties => {
    return {
      width: width || '100%',
      height: height || (variant === 'text' ? '16px' : '100px'),
      borderRadius: getBorderRadius(),
      backgroundColor: 'var(--color-surface-container-high, #e8e8ea)',
      backgroundImage:
        'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.4) 50%, rgba(255,255,255,0) 100%)',
      backgroundSize: '200% 100%',
      animation: 'shimmer 1.5s infinite',
      ...style,
    };
  };

  return <div style={getStyle()} className={className} {...props} />;
};

if (typeof document !== 'undefined') {
  const styleEl = document.createElement('style');
  styleEl.innerHTML = `
    @keyframes shimmer {
      from { background-position: 100% 0; }
      to { background-position: -100% 0; }
    }
  `;
  document.head.appendChild(styleEl);
}
export default Skeleton;

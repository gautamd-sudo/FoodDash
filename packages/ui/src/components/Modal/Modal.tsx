import React, { useEffect } from 'react';
import { Card } from '../Card/Card';
import { H3 } from '../Typography/Typography';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  footer,
  size = 'md',
}) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const overlayStyle: React.CSSProperties = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    backdropFilter: 'blur(4px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
  };

  const getWidth = () => {
    if (size === 'sm') return '400px';
    if (size === 'lg') return '800px';
    return '600px';
  };

  const containerStyle: React.CSSProperties = {
    width: '90%',
    maxWidth: getWidth(),
    display: 'flex',
    flexDirection: 'column',
    padding: 0,
    overflow: 'hidden',
  };

  const headerStyle: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px 24px',
    borderBottom: '1px solid var(--color-outline-variant, #bbcbba)',
  };

  const closeBtnStyle: React.CSSProperties = {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    fontSize: '24px',
    color: 'var(--color-on-surface-variant)',
    padding: 0,
  };

  const bodyStyle: React.CSSProperties = {
    padding: '24px',
    maxHeight: '70vh',
    overflowY: 'auto',
  };

  const footerStyle: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '12px',
    padding: '16px 24px',
    borderTop: '1px solid var(--color-outline-variant, #bbcbba)',
    backgroundColor: 'var(--color-surface-container-low)',
  };

  return (
    <div style={overlayStyle} onClick={onClose}>
      <Card elevation={2} style={containerStyle} onClick={(e) => e.stopPropagation()}>
        <div style={headerStyle}>
          {title ? <H3>{title}</H3> : <div></div>}
          <button style={closeBtnStyle} onClick={onClose}>
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>
        <div style={bodyStyle}>{children}</div>
        {footer && <div style={footerStyle}>{footer}</div>}
      </Card>
    </div>
  );
};

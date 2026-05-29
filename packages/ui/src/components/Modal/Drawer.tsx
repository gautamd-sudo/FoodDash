import React, { useEffect } from 'react';
import { Card } from '../Card/Card';
import { H3 } from '../Typography/Typography';

export interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  width?: string;
}

export const Drawer: React.FC<DrawerProps> = ({
  isOpen,
  onClose,
  title,
  children,
  footer,
  width = '450px',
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
    justifyContent: 'flex-end',
    zIndex: 1000,
  };

  const containerStyle: React.CSSProperties = {
    width: '100%',
    maxWidth: width,
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    borderRadius: 0,
    border: 'none',
    borderLeft: '1px solid var(--color-outline-variant, #bbcbba)',
    padding: 0,
    boxShadow: '-4px 0 24px rgba(0,0,0,0.15)',
    boxSizing: 'border-box',
    animation: 'slideIn 0.25s ease-out',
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
    flex: 1,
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

if (typeof document !== 'undefined') {
  const styleEl = document.createElement('style');
  styleEl.innerHTML = `
    @keyframes slideIn {
      from { transform: translateX(100%); }
      to { transform: translateX(0); }
    }
  `;
  document.head.appendChild(styleEl);
}

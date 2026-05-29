import React from 'react';
import { Typography } from '../Typography/Typography';

export interface NavItem {
  id: string;
  label: string;
  icon: string;
  onClick?: () => void;
}

export interface SideNavBarProps {
  activeId: string;
  items: NavItem[];
  brandName?: string;
  brandSubtitle?: string;
  user?: {
    name: string;
    role: string;
    avatarUrl?: string;
  };
}

export const SideNavBar: React.FC<SideNavBarProps> = ({
  activeId,
  items,
  brandName = 'Appetite Logic',
  brandSubtitle = 'Enterprise Admin',
  user,
}) => {
  const sidebarStyle: React.CSSProperties = {
    width: '240px',
    height: '100vh',
    position: 'fixed',
    left: 0,
    top: 0,
    backgroundColor: 'var(--color-surface-container-lowest, #ffffff)',
    borderRight: '1px solid var(--color-outline-variant, #bbcbba)',
    display: 'flex',
    flexDirection: 'column',
    padding: '24px 0px',
    boxSizing: 'border-box',
    zIndex: 100,
  };

  const headerStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '0 20px',
    marginBottom: '32px',
  };

  const logoStyle: React.CSSProperties = {
    width: '32px',
    height: '32px',
    backgroundColor: 'var(--color-primary, #006d34)',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#ffffff',
  };

  const navContainerStyle: React.CSSProperties = {
    flex: 1,
    padding: '0 8px',
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  };

  const itemStyle = (isActive: boolean): React.CSSProperties => ({
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    padding: '10px 16px',
    borderRadius: '8px',
    textDecoration: 'none',
    cursor: 'pointer',
    transition: 'all 0.15s ease',
    backgroundColor: isActive ? 'var(--color-surface-container-high, #e8e8ea)' : 'transparent',
    color: isActive ? 'var(--color-primary, #006d34)' : 'var(--color-on-surface-variant, #3c4a3d)',
    fontWeight: isActive ? '700' : '500',
    borderRight: isActive ? '4px solid var(--color-primary, #006d34)' : 'none',
  });

  const footerStyle: React.CSSProperties = {
    padding: '16px 20px 0 20px',
    borderTop: '1px solid var(--color-outline-variant, #bbcbba)',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  };

  const avatarStyle: React.CSSProperties = {
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    backgroundColor: 'var(--color-surface-container-high)',
    objectFit: 'cover',
  };

  return (
    <aside style={sidebarStyle}>
      <div style={headerStyle}>
        <div style={logoStyle}>
          <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>
            restaurant
          </span>
        </div>
        <div>
          <Typography
            variant="label-md"
            as="span"
            style={{ color: 'var(--color-primary)', fontWeight: 'bold' }}
          >
            {brandName}
          </Typography>
          <div
            style={{ fontSize: '11px', color: 'var(--color-on-surface-variant)', marginTop: '2px' }}
          >
            {brandSubtitle}
          </div>
        </div>
      </div>

      <nav style={navContainerStyle}>
        {items.map((item) => {
          const isActive = item.id === activeId;
          return (
            <div key={item.id} style={itemStyle(isActive)} onClick={item.onClick}>
              <span className="material-symbols-outlined">{item.icon}</span>
              <Typography
                variant="label-md"
                as="span"
                style={{ color: 'inherit', fontWeight: 'inherit' }}
              >
                {item.label}
              </Typography>
            </div>
          );
        })}
      </nav>

      {user && (
        <div style={footerStyle}>
          {user.avatarUrl ? (
            <img src={user.avatarUrl} alt={user.name} style={avatarStyle} />
          ) : (
            <div
              style={{
                ...avatarStyle,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#e2e2e5',
              }}
            >
              <span className="material-symbols-outlined">person</span>
            </div>
          )}
          <div style={{ overflow: 'hidden' }}>
            <Typography
              variant="label-md"
              as="p"
              style={{
                fontSize: '13px',
                margin: 0,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {user.name}
            </Typography>
            <div
              style={{
                fontSize: '11px',
                color: 'var(--color-on-surface-variant)',
                marginTop: '2px',
              }}
            >
              {user.role}
            </div>
          </div>
        </div>
      )}
    </aside>
  );
};

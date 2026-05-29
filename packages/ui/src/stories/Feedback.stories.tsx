import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { StatusBadge } from '../components/Badge/Badge';
import { Skeleton } from '../components/LoadingState/Skeleton';
import { EmptyState } from '../components/EmptyState/EmptyState';
import { Modal } from '../components/Modal/Modal';
import { Button } from '../components/Button/Button';

const meta: Meta = {
  title: 'Ecosystem/Feedback & Overlays',
  tags: ['autodocs'],
};

export default meta;

export const Badges: StoryObj = {
  render: () => (
    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
      <StatusBadge status="PENDING" />
      <StatusBadge status="PREPARING" />
      <StatusBadge status="READY" />
      <StatusBadge status="DELIVERED" />
      <StatusBadge status="CANCELLED" />
    </div>
  ),
};

export const Skeletons: StoryObj = {
  render: () => (
    <div style={{ width: '300px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
        <Skeleton variant="circle" width={48} height={48} />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <Skeleton variant="text" width="60%" height={16} />
          <Skeleton variant="text" width="40%" height={12} />
        </div>
      </div>
      <Skeleton variant="rect" width="100%" height={150} />
    </div>
  ),
};

export const Empty: StoryObj = {
  render: () => (
    <EmptyState
      title="No Active Orders"
      description="You don't have any incoming or preparing orders at the moment. Active orders will appear here automatically."
      icon="receipt"
      actionLabel="Refresh dashboard"
      onActionClick={() => alert('Refreshing...')}
    />
  ),
};

export const InteractiveModal: StoryObj = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <div>
        <Button onClick={() => setOpen(true)}>Open Order Details Modal</Button>
        <Modal
          isOpen={open}
          onClose={() => setOpen(false)}
          title="Order #FD-8921 Details"
          footer={
            <>
              <Button variant="outline" onClick={() => setOpen(false)}>
                Close
              </Button>
              <Button variant="primary" onClick={() => alert('Order accepted!')}>
                Accept Order
              </Button>
            </>
          }
        >
          <div>
            <p>
              <strong>Customer:</strong> Alex Sterling
            </p>
            <p>
              <strong>Address:</strong> 123 Pine St, San Francisco, CA
            </p>
            <hr style={{ border: 'none', borderBottom: '1px solid #eee', margin: '16px 0' }} />
            <p>2x Wagyu Classic Burger ($36.00)</p>
            <p>1x Truffle Loaded Fries ($8.50)</p>
          </div>
        </Modal>
      </div>
    );
  },
};

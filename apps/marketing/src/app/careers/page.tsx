import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Careers - FoodDash',
  description: 'Join the FoodDash team.',
};

export default function Careers() {
  return (
    <div>
      <div className="page-header">
        <h1>Careers</h1>
        <p>Join us in reshaping the future of delivery.</p>
      </div>
      <div className="content">
        <h2>Open Positions</h2>
        <div style={{ border: '1px solid var(--border)', padding: '20px', borderRadius: 'var(--radius)', marginTop: '20px' }}>
          <h3>Senior Backend Engineer</h3>
          <p style={{ color: 'var(--muted)' }}>San Francisco, CA • Full-Time</p>
        </div>
        <div style={{ border: '1px solid var(--border)', padding: '20px', borderRadius: 'var(--radius)', marginTop: '20px' }}>
          <h3>Product Designer</h3>
          <p style={{ color: 'var(--muted)' }}>Remote • Full-Time</p>
        </div>
      </div>
    </div>
  );
}

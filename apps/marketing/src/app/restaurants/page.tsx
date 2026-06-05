import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Our Restaurants - FoodDash',
  description: 'Browse the best restaurants near you on FoodDash.',
};

export default function Restaurants() {
  return (
    <div>
      <div className="page-header">
        <h1>Restaurants</h1>
        <p>Discover local favorites and national brands.</p>
      </div>
      <div className="content">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px' }}>
          {['Burger House', 'Sushi Station', 'Pizza Express', 'Healthy Greens', 'Taco Fiesta', 'Pasta Paradise'].map(name => (
            <div key={name} style={{ border: '1px solid var(--border)', padding: '20px', borderRadius: 'var(--radius)' }}>
              <h3>{name}</h3>
              <p style={{ color: 'var(--muted)', marginTop: '10px' }}>$$ • Fast Food</p>
              <button className="btn" style={{ marginTop: '20px', padding: '8px 16px', width: '100%' }}>View Menu</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

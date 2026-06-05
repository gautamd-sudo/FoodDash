import Link from 'next/link';

export default function Home() {
  return (
    <div>
      <section className="hero">
        <h1>Delicious Food, Delivered Fast</h1>
        <p>Your favorite local restaurants are just a tap away.</p>
        <Link href="/restaurants" className="btn">Explore Restaurants</Link>
      </section>

      <section style={{ marginTop: '60px', textAlign: 'center' }}>
        <h2>Why FoodDash?</h2>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '40px' }}>
          <div style={{ flex: 1, padding: '20px' }}>
            <h3>Fast Delivery</h3>
            <p style={{ color: 'var(--muted)', marginTop: '10px' }}>Hot food delivered to your door in under 30 minutes.</p>
          </div>
          <div style={{ flex: 1, padding: '20px' }}>
            <h3>Top Rated</h3>
            <p style={{ color: 'var(--muted)', marginTop: '10px' }}>We partner with the best restaurants in your city.</p>
          </div>
          <div style={{ flex: 1, padding: '20px' }}>
            <h3>Live Tracking</h3>
            <p style={{ color: 'var(--muted)', marginTop: '10px' }}>Watch your order arrive in real-time on our map.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

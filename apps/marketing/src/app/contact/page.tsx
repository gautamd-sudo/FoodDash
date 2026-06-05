import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us - FoodDash',
  description: 'Get in touch with the FoodDash team.',
};

export default function Contact() {
  return (
    <div>
      <div className="page-header">
        <h1>Contact Us</h1>
        <p>We are here to help!</p>
      </div>
      <div className="content" style={{ textAlign: 'center' }}>
        <h2>Customer Support</h2>
        <p>Email: support@fooddash.com</p>
        <p>Phone: 1-800-FOOD-DASH</p>

        <h2 style={{ marginTop: '40px' }}>Restaurant Partnerships</h2>
        <p>Email: partners@fooddash.com</p>
        
        <form style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '40px', textAlign: 'left' }}>
          <input type="text" placeholder="Your Name" style={{ padding: '10px', borderRadius: '4px', border: '1px solid var(--border)' }} />
          <input type="email" placeholder="Your Email" style={{ padding: '10px', borderRadius: '4px', border: '1px solid var(--border)' }} />
          <textarea rows={5} placeholder="Your Message" style={{ padding: '10px', borderRadius: '4px', border: '1px solid var(--border)' }}></textarea>
          <button className="btn" type="button">Send Message</button>
        </form>
      </div>
    </div>
  );
}

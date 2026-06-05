import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy - FoodDash',
  description: 'FoodDash Privacy Policy.',
  robots: 'noindex, nofollow',
};

export default function Privacy() {
  return (
    <div>
      <div className="page-header">
        <h1>Privacy Policy</h1>
        <p>Last updated: June 2026</p>
      </div>
      <div className="content">
        <h2>1. Information We Collect</h2>
        <p>We collect information you provide directly to us, such as when you create or modify your account.</p>
        <h2>2. How We Use Your Information</h2>
        <p>We use the information we collect to provide, maintain, and improve our services.</p>
        <h2>3. Sharing of Information</h2>
        <p>We may share the information we collect with restaurants and drivers to fulfill your orders.</p>
      </div>
    </div>
  );
}

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service - FoodDash',
  description: 'FoodDash Terms of Service.',
  robots: 'noindex, nofollow',
};

export default function Terms() {
  return (
    <div>
      <div className="page-header">
        <h1>Terms of Service</h1>
        <p>Last updated: June 2026</p>
      </div>
      <div className="content">
        <h2>1. Acceptance of Terms</h2>
        <p>By using our services, you agree to be bound by these Terms.</p>
        <h2>2. User Accounts</h2>
        <p>You are responsible for safeguarding your password and you agree not to disclose your password to any third party.</p>
        <h2>3. Acceptable Use</h2>
        <p>You agree not to misuse our services or help anyone else do so.</p>
      </div>
    </div>
  );
}

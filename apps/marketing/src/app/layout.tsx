import type { Metadata } from 'next';
import './globals.css';
import Link from 'next/link';
import Script from 'next/script';

export const metadata: Metadata = {
  title: 'FoodDash - The Best Food Delivery',
  description: 'Order food from your favorite local restaurants, delivered fast.',
  keywords: 'food delivery, order food online, restaurants',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Analytics Script Simulation */}
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-XXXXXXX');
          `}
        </Script>
      </head>
      <body>
        <div className="container">
          <nav className="navbar">
            <Link href="/" style={{ fontSize: '24px', fontWeight: 'bold', color: 'var(--primary)' }}>FoodDash</Link>
            <div className="nav-links">
              <Link href="/restaurants">Restaurants</Link>
              <Link href="/about">About Us</Link>
              <Link href="/contact">Contact</Link>
            </div>
          </nav>
          
          <main>{children}</main>
          
          <footer className="footer">
            <p>&copy; {new Date().getFullYear()} FoodDash Inc. All rights reserved.</p>
            <div className="footer-links">
              <Link href="/careers">Careers</Link>
              <Link href="/privacy">Privacy Policy</Link>
              <Link href="/terms">Terms of Service</Link>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}

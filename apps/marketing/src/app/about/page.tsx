import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us - FoodDash',
  description: 'Learn about FoodDash and our mission to deliver great food.',
};

export default function About() {
  return (
    <div>
      <div className="page-header">
        <h1>About Us</h1>
      </div>
      <div className="content">
        <h2>Our Mission</h2>
        <p>We believe that ordering food should be fast, easy, and reliable. FoodDash was founded in 2024 to connect hungry customers with their favorite local restaurants.</p>
        
        <h2>Our Team</h2>
        <p>We are a dedicated group of food lovers and technologists building the next generation of delivery infrastructure.</p>
      </div>
    </div>
  );
}

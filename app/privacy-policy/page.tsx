import Link from "next/link";
export default function PrivacyPolicyPage() {
  return (
    <div className="page">
      <header className="legalNav">
        <Link className="brandLogo" href="/">
          <img src="/logo-transparent.png" alt="AWGenesis" width="180" height="30" />
        </Link>
        <nav className="legalNavLinks">
          <Link href="/">Home</Link>
          <a href="/terms-of-service">Terms</a>
          <a href="/refund-policy">Refunds</a>
        </nav>
      </header>

      <main className="legalPage">
        <h1>Privacy Policy</h1>
        <p><strong>Effective date:</strong> June 18, 2026</p>

        <h2>1. Information We Collect</h2>
        <p>
          We collect the information you provide when you contact us or place an order, such as your name, email address,
          phone number, business name, and payment information. We also collect technical data such as your IP address and
          browser type when you visit our website.
        </p>

        <h2>2. How We Use Your Information</h2>
        <p>We use your information to:</p>
        <ul>
          <li>Process and fulfill your orders.</li>
          <li>Communicate with you about your purchase.</li>
          <li>Improve our website and services.</li>
          <li>Comply with legal obligations.</li>
        </ul>

        <h2>3. Payment Processing</h2>
        <p>
          Payments are processed securely by our payment provider. We do not store your full payment card details on our
          servers.
        </p>

        <h2>4. Data Sharing</h2>
        <p>
          We do not sell your personal data. We only share information with trusted service providers necessary to operate
          our business, such as payment processors and hosting services.
        </p>

        <h2>5. Cookies and Tracking</h2>
        <p>
          Our website may use basic cookies and analytics tools to understand how visitors use the site. You can disable
          cookies in your browser settings.
        </p>

        <h2>6. Your Rights</h2>
        <p>
          You have the right to access, update, or request deletion of your personal information. To make a request,
          contact us at <a href="mailto:info@awgenesis.com">info@awgenesis.com</a>.
        </p>

        <h2>7. Data Retention</h2>
        <p>
          We retain your information for as long as necessary to fulfill orders, comply with legal obligations, and
          resolve disputes.
        </p>

        <h2>8. Contact</h2>
        <p>
          AWGenesis LLC · 48 Columbia Ave Apt 2B, Kearny, NJ 07032 USA ·
          <a href="mailto:info@awgenesis.com">info@awgenesis.com</a> ·
          <a href="tel:+12014092403">+1 (201) 409-2403</a>
        </p>
      </main>
    </div>
  );
}

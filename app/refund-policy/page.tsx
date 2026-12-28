import Link from "next/link";
export default function RefundPolicyPage() {
  return (
    <div className="page">
      <header className="legalNav">
        <Link className="brandLogo" href="/">
          <img src="/logo-transparent.png" alt="AWGenesis" width="180" height="30" />
        </Link>
        <nav className="legalNavLinks">
          <Link href="/">Home</Link>
          <a href="/terms-of-service">Terms</a>
          <a href="/privacy-policy">Privacy</a>
        </nav>
      </header>

      <main className="legalPage">
        <h1>Refund Policy</h1>
        <p><strong>Effective date:</strong> June 18, 2026</p>

        <h2>1. General Policy</h2>
        <p>
          We want you to be satisfied with your purchase. Because our services include both custom work and digital
          products, refund eligibility depends on the type of service and the stage of delivery.
        </p>

        <h2>2. 1-on-1 Services</h2>
        <p>
          For 1-on-1 services such as landing pages, website setup, and copy cleanup, you may request a full refund if
          work has not yet started. Once work has begun, refunds are partial and based on the amount of work completed.
          Completed services are not refundable.
        </p>

        <h2>3. Digital Files and Downloads</h2>
        <p>
          Due to the nature of digital files and downloadable products, all sales are final once the file has been
          delivered or the download link has been sent. Refunds may be considered if the file is defective or does not
          match the described scope.
        </p>

        <h2>4. How to Request a Refund</h2>
        <p>
          Submit your refund request in writing to <a href="mailto:info@awgenesis.com">info@awgenesis.com</a> within 14 days of
          purchase. Include your order details and the reason for the request.
        </p>

        <h2>5. Processing Time</h2>
        <p>
          Approved refunds are processed to the original payment method within 5–10 business days, depending on the
          payment provider.
        </p>

        <h2>6. Contact</h2>
        <p>
          For refund questions, contact us at <a href="mailto:info@awgenesis.com">info@awgenesis.com</a> or by phone at
          <a href="tel:+12014092403">+1 (201) 409-2403</a>.
        </p>
      </main>
    </div>
  );
}

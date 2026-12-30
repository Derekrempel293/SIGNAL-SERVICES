import Link from "next/link";
import { BrandLogo } from "../components/brand-logo";

export const metadata = {
  title: "Privacy Policy | STONE & SIGNAL Winnipeg",
  description: "Learn how STONE & SIGNAL handles account details, job applications, service requests and payment information.",
};

export default function PrivacyPage() {
  return (
    <main className="legalPage">
      <header className="legalNav wrap"><BrandLogo /><Link href="/">Back to STONE &amp; SIGNAL ↗</Link></header>
      <section className="legalHero"><div className="wrap"><div className="eyebrow">STONE &amp; SIGNAL · WINNIPEG, MANITOBA</div><h1>Privacy <em>policy.</em></h1><p>How information is collected, used and protected when you use our website and marketplace services.</p><small>Last updated: December 30, 2026</small></div></section>
      <article className="legalContent wrap">
        <p className="legalLead">STONE &amp; SIGNAL respects the privacy of people who visit the website, browse opportunities, submit forms or create an account. This policy explains the information the website may handle and the choices available to you.</p>
        <h2>1. Information we collect</h2>
        <p>Depending on the features you use, information you submit may include your name, email address, phone number, account details, business name, service area, job-posting details, job applications, service requests and messages. Do not submit passwords, payment-card numbers or sensitive personal information in free-text fields.</p>
        <p>When you visit the website, the hosting and security services may process technical information needed to deliver and protect the site, such as IP address, browser and device information, request timestamps and diagnostic logs.</p>
        <h2>2. How information is used</h2>
        <ul>
          <li>To create and maintain accounts and provide requested website features.</li>
          <li>To publish paid job listings and allow workers to submit applications.</li>
          <li>To receive and review service requests and provider applications.</li>
          <li>To communicate about submissions, account activity, support and service updates.</li>
          <li>To prevent spam, abuse, fraud and unauthorized access, and to maintain site security.</li>
          <li>To meet legal, accounting and record-keeping obligations.</li>
        </ul>
        <h2>3. When information is shared</h2>
        <p>Information is shared only as needed to operate the service, respond to your request, or meet legal obligations. For example, an application may disclose the applicant's name, contact details and message to the employer who posted the job. A service request may be reviewed by the STONE &amp; SIGNAL team and, where appropriate, shared with a relevant service provider after the next steps are explained.</p>
        <p>Website infrastructure and account services use third-party providers, including Cloudflare for hosting and delivery, Neon for database and authentication services, and Stripe for payment processing. Those providers process information under their own terms and privacy policies. STONE &amp; SIGNAL does not store your full payment-card number on this website; payment details are entered into Stripe's checkout experience.</p>
        <h2>4. Payments</h2>
        <p>Job-listing checkout is designed to charge CAD $15 per listing through Stripe. Stripe processes payment credentials and returns payment status information needed to activate a listing. Do not send card details to STONE &amp; SIGNAL through email, application messages or website forms.</p>
        <h2>5. Storage, security and retention</h2>
        <p>Information is stored using the website's configured hosting, database and authentication services. Reasonable technical and organizational safeguards are used, but no internet transmission or storage system can be guaranteed completely secure. Access to operational data should be limited to people who need it to administer the service.</p>
        <p>Information is retained only for as long as reasonably needed for the purpose it was collected, to maintain account and marketplace records, resolve disputes, prevent abuse, and comply with applicable legal obligations. Actual retention periods may vary by record type and legal requirements.</p>
        <h2>6. Your choices and privacy requests</h2>
        <p>You can choose what information to submit and may stop using the website at any time. You may request access to, correction of or deletion of personal information, subject to applicable legal and operational requirements. To make a request, use the <Link href="/request?category=Website%20privacy%20request&title=Privacy%20or%20data%20request">customer request form</Link> and identify it as a privacy request. Do not include passwords or payment-card details.</p>
        <h2>7. Children</h2>
        <p>The marketplace is intended for adults acting in employment, business, service-provider or customer contexts. Do not submit information about a child unless you are legally authorized and it is necessary for a lawful purpose.</p>
        <h2>8. Changes and contact</h2>
        <p>This policy may be updated as the website's features and legal requirements change. The latest version will be posted on this page with its update date. For a privacy question, use the privacy-request process described above.</p>
        <p className="legalNotice">This page describes the current intended operation of the website. The site operator should review and complete this policy with its formal business identity and contact details before public commercial launch.</p>
        <div className="legalBottom"><Link href="/terms">Read the Terms of Use ↗</Link><Link href="/">Return home ↗</Link></div>
      </article>
      <footer className="legalFooter"><div className="wrap"><span>STONE &amp; SIGNAL · WINNIPEG, MANITOBA</span><span><Link href="/terms">Terms</Link> · <Link href="/privacy">Privacy</Link></span></div></footer>
    </main>
  );
}

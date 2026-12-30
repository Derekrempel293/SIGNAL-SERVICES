import Link from "next/link";
import { BrandLogo } from "../components/brand-logo";

export const metadata = {
  title: "Terms of Use | STONE & SIGNAL Winnipeg",
  description: "Read the terms for using the STONE & SIGNAL jobs, services and local marketplace website.",
};

export default function TermsPage() {
  return (
    <main className="legalPage">
      <header className="legalNav wrap"><BrandLogo /><Link href="/">Back to STONE &amp; SIGNAL ↗</Link></header>
      <section className="legalHero"><div className="wrap"><div className="eyebrow">STONE &amp; SIGNAL · WINNIPEG, MANITOBA</div><h1>Terms of <em>use.</em></h1><p>Rules and responsibilities for using the STONE &amp; SIGNAL website and marketplace features.</p><small>Last updated: December 30, 2026</small></div></section>
      <article className="legalContent wrap">
        <p className="legalLead">By accessing or using STONE &amp; SIGNAL, you agree to these terms. If you do not agree, do not use the website. These terms apply to visitors, workers, employers, customers, providers and account holders.</p>
        <h2>1. What STONE &amp; SIGNAL provides</h2>
        <p>STONE &amp; SIGNAL is a Winnipeg-focused online platform intended to connect people with local work opportunities, service providers, creative services and mobility-related offerings. Some divisions or features may be previews, under development or unavailable. A page describing a future feature does not mean that bookings, transportation, payment or provider services are currently active.</p>
        <h2>2. Marketplace role</h2>
        <p>Unless a separate written agreement says otherwise, STONE &amp; SIGNAL provides website and marketplace tools. It is not the employer of workers using job listings, does not hire applicants on behalf of employers, and does not itself perform the work described by independent service providers. A listing, application or request does not create an employment, agency, partnership or service contract with STONE &amp; SIGNAL.</p>
        <p>Users are responsible for evaluating the people and businesses they contact, confirming qualifications, licences, insurance, scope, timing, pricing and safety arrangements, and entering any required agreement directly with the relevant party. STONE &amp; SIGNAL does not guarantee a user's identity, qualifications, availability, conduct, work quality or payment.</p>
        <h2>3. Employer and job-poster responsibilities</h2>
        <p>Employers must be authorized to post each opportunity and must provide accurate, lawful and non-misleading information. Employers are responsible for wages, payroll, deductions, workplace safety, employment standards, worker classification, permits and all other legal obligations that apply to them. Listings must not discriminate unlawfully, misrepresent compensation or request unlawful fees from applicants.</p>
        <h2>4. Worker and applicant responsibilities</h2>
        <p>Applicants must provide truthful information, use respectful communication and assess an opportunity before accepting work. Do not share passwords, financial account credentials or payment-card details in an application. Confirm the employer, work location, duties, pay, schedule and safety expectations independently before starting work.</p>
        <h2>5. Service providers and customers</h2>
        <p>Providers are responsible for their services, representations, permits, professional credentials, insurance, taxes, pricing, customer communications and compliance with applicable laws. Customers are responsible for describing their needs accurately, confirming the provider's suitability and agreeing directly on the work, price, schedule and payment terms. A request form is not a confirmed booking or a guarantee that a provider is available.</p>
        <h2>6. Listing fees and payments</h2>
        <p>The current job-posting checkout displays a fee of CAD $15 for one job listing. Payment is processed by Stripe. A listing is intended to become visible only after the payment notification has been verified by the website. Do not treat a browser return from checkout alone as proof that a listing is active. Any additional fees or refund terms must be clearly shown before the relevant transaction is completed and remain subject to applicable law.</p>
        <h2>7. Acceptable use</h2>
        <p>You must not use the website to post false, unlawful, misleading, discriminatory, abusive, fraudulent or infringing content; harvest personal information; spam users; interfere with site security; upload malicious code; impersonate another person; or bypass access controls. Do not use the platform to facilitate illegal work, unsafe activity or scams.</p>
        <h2>8. Accounts and moderation</h2>
        <p>You are responsible for protecting your sign-in credentials and for activity carried out through your account. Notify the site operator if you believe your account has been compromised. STONE &amp; SIGNAL may remove content, restrict access or suspend accounts where reasonably necessary to protect users, maintain the service or comply with law.</p>
        <h2>9. Content and intellectual property</h2>
        <p>You retain rights to content you submit, while granting STONE &amp; SIGNAL permission to host, display, format and use that content as needed to operate and promote the relevant marketplace feature. You must have the rights and permissions needed to submit it. The STONE &amp; SIGNAL name, brand elements, website design and original site materials may not be copied or used commercially without permission, except where permitted by law.</p>
        <h2>10. Disclaimers and liability</h2>
        <p>The website is provided on an “as available” basis. To the extent permitted by law, STONE &amp; SIGNAL disclaims warranties that the platform will be uninterrupted, error-free, secure or suitable for every purpose. The site operator is not responsible for agreements, work, employment decisions, payments or disputes between users. Nothing in these terms excludes rights or liabilities that cannot legally be excluded under applicable law.</p>
        <h2>11. Changes and governing law</h2>
        <p>These terms may be updated as the platform develops. The latest version will be posted here with its update date. These terms are intended to be governed by the laws applicable in Manitoba and the federal laws of Canada that apply there, without limiting any mandatory rights you may have.</p>
        <p className="legalNotice">This is a practical draft for the current marketplace concept, not a substitute for legal review. The site operator should add its formal business identity and contact details and obtain Manitoba legal review before public commercial launch.</p>
        <div className="legalBottom"><Link href="/privacy">Read the Privacy Policy ↗</Link><Link href="/">Return home ↗</Link></div>
      </article>
      <footer className="legalFooter"><div className="wrap"><span>STONE &amp; SIGNAL · WINNIPEG, MANITOBA</span><span><Link href="/terms">Terms</Link> · <Link href="/privacy">Privacy</Link></span></div></footer>
    </main>
  );
}

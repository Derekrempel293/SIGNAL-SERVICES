import Link from "next/link";

export default function JobPaymentSuccessPage() {
  return <main>
    <nav className="nav wrap"><a className="brand brandLockup" href="/"><img src="/signal-services-mark.svg" alt=""/><span className="brandWords">SIGNAL <b>SERVICES</b></span></a><div className="navlinks"><Link href="/jobs">Browse jobs</Link><Link href="/account">Account</Link></div></nav>
    <section className="directoryHero"><div className="wrap"><div className="eyebrow muted">CHECKOUT RETURN</div><h1>Thanks for<br/><em>your payment.</em></h1><p>Stripe has returned you to Signal Services. Your listing will appear once our secure payment notification has been verified.</p><p><Link className="button primary" href="/employer">Go to employer dashboard ↗</Link></p><p><Link className="textlink" href="/jobs">Browse job listings</Link></p></div></section>
  </main>;
}

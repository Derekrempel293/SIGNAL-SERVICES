import Link from "next/link";
import AuthForm from "../auth-form";

export default function SignUpPage() {
  return <main><nav className="nav wrap"><a className="brand brandLockup" href="/" aria-label="STONE & SIGNAL home"><img src="/signal-services-mark.svg" alt="" width="44" height="44"/><span className="brandWords">STONE <b>&amp; SIGNAL</b></span></a><div className="navlinks"><Link href="/services">Services</Link><Link href="/auth/sign-in" className="navcta">Sign in</Link></div></nav><section className="directoryHero"><div className="wrap"><div className="eyebrow muted">JOIN THE COMMUNITY</div><h1>Create your<br/><em>account.</em></h1><p>Sign up to get started with Signal Services.</p></div></section><section className="wrap authContent"><div className="joinIntro"><h2>One account.<br/><em>More connection.</em></h2><p>Customers can track their activity. Providers can build their presence in the directory.</p><p>Already registered? <Link href="/auth/sign-in">Sign in</Link>.</p></div><AuthForm mode="sign-up"/></section></main>;
}

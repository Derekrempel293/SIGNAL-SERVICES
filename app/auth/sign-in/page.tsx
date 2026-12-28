import Link from "next/link";
import AuthForm from "../auth-form";

export default function SignInPage() {
  return <main><nav className="nav wrap"><a className="brand brandLockup" href="/" aria-label="STONE & SIGNAL home"><img src="/signal-services-mark.svg" alt="" width="44" height="44"/><span className="brandWords">STONE <b>&amp; SIGNAL</b></span></a><div className="navlinks"><Link href="/services">Services</Link><Link href="/auth/sign-up" className="navcta">Create account</Link></div></nav><section className="directoryHero"><div className="wrap"><div className="eyebrow muted">WELCOME BACK</div><h1>Sign in to<br/><em>Signal Services.</em></h1><p>Access your marketplace account and manage your activity.</p></div></section><section className="wrap authContent"><div className="joinIntro"><h2>Your account,<br/><em>all in one place.</em></h2><p>Sign in to continue.</p><p>New here? <Link href="/auth/sign-up">Create an account</Link>.</p></div><AuthForm mode="sign-in"/></section></main>;
}

import Link from "next/link";
import AuthForm from "../auth-form";

const authReady = Boolean(process.env.NEON_AUTH_BASE_URL && process.env.NEON_AUTH_COOKIE_SECRET);

export default function SignUpPage() {
  return <main><nav className="nav wrap"><a className="brand" href="/">STONE <span>&amp; SIGNAL</span></a><div className="navlinks"><Link href="/services">Services</Link><Link href="/auth/sign-in" className="navcta">Sign in</Link></div></nav><section className="directoryHero"><div className="wrap"><div className="eyebrow muted">JOIN THE COMMUNITY</div><h1>Create your<br/><em>account.</em></h1><p>Sign up to get started with STONE & SIGNAL.</p></div></section><section className="wrap authContent"><div className="joinIntro"><h2>One account.<br/><em>More connection.</em></h2><p>Customers can track their activity. Providers can build their presence in the directory.</p><p>Already registered? <Link href="/auth/sign-in">Sign in</Link>.</p></div>{authReady ? <AuthForm mode="sign-up"/> : <div className="joinForm"><h2>Account registration is being prepared.</h2><p>Secure account creation is temporarily unavailable while account services are configured. Please check back soon.</p><Link href="/services">Continue browsing services ↗</Link></div>}</section></main>;
}

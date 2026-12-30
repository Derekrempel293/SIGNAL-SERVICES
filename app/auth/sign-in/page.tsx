import Link from "next/link";
import AuthForm from "../auth-form";

const authReady = Boolean(process.env.NEON_AUTH_BASE_URL && process.env.NEON_AUTH_COOKIE_SECRET);

export default function SignInPage() {
  return <main><nav className="nav wrap"><a className="brand" href="/">STONE <span>&amp; SIGNAL</span></a><div className="navlinks"><Link href="/services">Services</Link><Link href="/auth/sign-up" className="navcta">Create account</Link></div></nav><section className="directoryHero"><div className="wrap"><div className="eyebrow muted">WELCOME BACK</div><h1>Sign in to<br/><em>STONE & SIGNAL.</em></h1><p>Access your marketplace account and manage your activity.</p></div></section><section className="wrap authContent"><div className="joinIntro"><h2>Your account,<br/><em>all in one place.</em></h2><p>Sign in to continue.</p><p>New here? <Link href="/auth/sign-up">Create an account</Link>.</p></div>{authReady ? <AuthForm mode="sign-in"/> : <div className="joinForm"><h2>Account access is being prepared.</h2><p>Secure sign-in is temporarily unavailable while account services are configured. Please check back soon.</p><Link href="/services">Continue browsing services ↗</Link></div>}</section></main>;
}

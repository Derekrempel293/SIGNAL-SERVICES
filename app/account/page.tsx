"use client";

import { FormEvent, useState } from "react";
import { authClient } from "@/lib/auth-client";

export default function AccountPage() {
  const [mode, setMode] = useState<"signin" | "signup">("signup");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      const result = mode === "signup"
        ? await authClient.signUp.email({ name, email, password, callbackURL: "/dashboard" })
        : await authClient.signIn.email({ email, password, callbackURL: "/dashboard" });
      if (result.error) throw new Error(result.error.message || "Unable to continue.");
      window.location.assign("/dashboard");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main>
      <nav className="nav wrap"><a className="brand" href="/">SIGNAL<span> SERVICES</span></a><div className="navlinks"><a href="/services">Browse services</a><a className="navcta" href="/">Home</a></div></nav>
      <section className="directoryHero"><div className="wrap"><div className="eyebrow muted">YOUR SIGNAL SERVICES ACCOUNT</div><h1>Good to have<br/><em>you here.</em></h1><p>Create an account to keep your service activity in one place, or sign in to continue.</p></div></section>
      <section className="wrap accountWrap">
        <div className="accountPanel">
          <div className="accountTabs"><button type="button" className={mode === "signup" ? "active" : ""} onClick={() => { setMode("signup"); setMessage(""); }}>Create account</button><button type="button" className={mode === "signin" ? "active" : ""} onClick={() => { setMode("signin"); setMessage(""); }}>Sign in</button></div>
          <form className="joinForm accountForm" onSubmit={submit}>
            {mode === "signup" ? <label>Full name<input required minLength={2} maxLength={100} autoComplete="name" value={name} onChange={event => setName(event.target.value)} /></label> : null}
            <label>Email address<input required type="email" maxLength={254} autoComplete="email" value={email} onChange={event => setEmail(event.target.value)} /></label>
            <label>Password<input required type="password" minLength={12} maxLength={128} autoComplete={mode === "signup" ? "new-password" : "current-password"} value={password} onChange={event => setPassword(event.target.value)} /></label>
            {mode === "signup" ? <p className="requestNotice">Use at least 12 characters. Your account starts with customer access; administrator access is never selectable during sign-up.</p> : null}
            <button className="button primary" disabled={busy} type="submit">{busy ? "Please wait…" : mode === "signup" ? "Create my account" : "Sign in"} <span>↗</span></button>
            {message ? <p className="formMessage error" role="alert">{message}</p> : null}
          </form>
        </div>
      </section>
      <footer className="wrap footer"><a className="brand" href="/">SIGNAL<span> SERVICES</span></a><p>Local connections. Work that gets done.</p><small>© {new Date().getFullYear()} Signal Services</small></footer>
    </main>
  );
}

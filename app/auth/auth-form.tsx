"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth/client";

export default function AuthForm({ mode }: { mode: "sign-in" | "sign-up" }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [verify, setVerify] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setNotice("");
    try {
      if (verify) {
        await authClient.emailOtp.verifyEmail({ email, otp });
        await authClient.signIn.email({ email, password });
        router.push("/account");
        router.refresh();
      } else if (mode === "sign-up") {
        await authClient.signUp.email({ name, email, password });
        setVerify(true);
        setNotice("We sent a verification code to your email. Enter it below to finish creating your account.");
      } else {
        await authClient.signIn.email({ email, password });
        router.push("/account");
        router.refresh();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication failed. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="joinForm authForm" onSubmit={submit}>
      {mode === "sign-up" && !verify ? <label>Full name<input required minLength={2} maxLength={100} value={name} onChange={e=>setName(e.target.value)} autoComplete="name" /></label> : null}
      <label>Email address<input type="email" required maxLength={254} value={email} onChange={e=>setEmail(e.target.value)} autoComplete="email" /></label>
      {!verify ? <label>Password<input type="password" required minLength={8} maxLength={128} value={password} onChange={e=>setPassword(e.target.value)} autoComplete={mode==="sign-in"?"current-password":"new-password"} /></label> : <label>Verification code<input required inputMode="numeric" autoComplete="one-time-code" value={otp} onChange={e=>setOtp(e.target.value)} placeholder="Enter the code from your email" /></label>}
      {notice ? <p className="formMessage success" role="status">{notice}</p> : null}
      {error ? <p className="formMessage error" role="alert">{error}</p> : null}
      <button className="button primary" type="submit" disabled={busy}>{busy ? "Please wait…" : verify ? "Verify email and continue" : mode==="sign-up" ? "Create account" : "Sign in"} <span>↗</span></button>
      {verify ? <button className="authTextButton" type="button" onClick={()=>{setVerify(false);setOtp("");setNotice("");setError("");}}>Back</button> : null}
    </form>
  );
}

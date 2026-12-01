"use client";

import { FormEvent, useState } from "react";

export function SignIn() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      const response = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const result = await response.json();
      if (!response.ok) setError(result.error);
      else window.location.assign("/gallery");
    } catch {
      setError("Une erreur est survenue. Réessayez dans un instant.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="auth-shell">
      <section className="auth-panel">
        <a className="brand" href="/" aria-label="Stillroom home"><span className="brand-mark">s.</span><span>stillroom</span></a>
        <div className="auth-content">
          <div className="eyebrow">YOUR LITTLE CORNER OF THE INTERNET</div>
          <h1>Welcome back.</h1>
          <p className="auth-intro">A few lovely things are waiting for you.</p>
          <form onSubmit={handleSubmit} className="auth-form">
            <label htmlFor="username">Username</label>
            <input id="username" autoComplete="username" value={username} onChange={(event) => setUsername(event.target.value)} placeholder="Enter your username" required />
            <label htmlFor="password">Password</label>
            <input id="password" type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Enter your password" required />
            <div className="form-meta"><label className="remember"><input type="checkbox" defaultChecked /> <span>Keep me signed in</span></label><span className="muted">Forgot password?</span></div>
            {error && <p className="form-error" role="alert">{error}</p>}
            <button className="primary-button" type="submit" disabled={busy}>{busy ? "Signing in…" : "Sign in"}<span aria-hidden="true">↗</span></button>
          </form>
          <p className="auth-foot">New around here? <span>Come on in</span></p>
        </div>
        <p className="panel-note">A softer place to land.</p>
      </section>
      <section className="visual-panel" aria-label="A quiet reading corner">
        <img src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=90" alt="Sunlit creative studio with plants and a shared table" />
        <div className="visual-tint" />
        <div className="visual-top"><span>STORIES, IN STILLNESS</span><span className="tiny-spark">✳</span></div>
        <div className="quote-card">
          <div className="quote-mark">“</div>
          <blockquote>We make a life by what we give our attention to.</blockquote>
          <div className="quote-rule" />
          <p className="quote-by">A NOTE TO SLOW DOWN</p>
          <div className="quote-bottom"><span>Issue 01 · The everyday</span><span className="quote-arrows">←　→</span></div>
        </div>
        <div className="visual-caption">COLLECT WHAT MOVES YOU <span>✳</span></div>
      </section>
    </main>
  );
}

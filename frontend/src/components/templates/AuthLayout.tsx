import type { ReactNode } from "react";

import "../../styles/auth.css";

interface AuthLayoutProps {
  children: ReactNode;
}

export default function AuthLayout({
  children
}: AuthLayoutProps) {
  return (
    <main className="auth-layout">

      <section className="auth-brand-panel">

        <div className="auth-logo">
          <span className="auth-logo-mark">✓</span>
          ApproveIt
        </div>

        <div className="auth-brand-content">
          <h1>
            Approvals, without the chase.
          </h1>

          <p>
            Raise requests, track decisions and
            keep work moving.
          </p>

          <div
            className="auth-flow"
            aria-hidden="true"
          >
            <div className="auth-flow-card">
              Request raised
            </div>

            <div className="auth-flow-line" />

            <div className="auth-flow-card">
              Manager review
            </div>

            <div className="auth-flow-line" />

            <div className="auth-flow-card approved">
              ✓ Approved
            </div>
          </div>
        </div>

        <small>
          ApproveIt · Simplified approvals
        </small>

      </section>

      <section className="auth-form-panel">
        <div className="auth-form-container">
          {children}
        </div>
      </section>

    </main>
  );
}
import './LoginPage.css';

export default function LoginPage() {
  return (
    <main className="login-page">
      <section className="brand-panel" aria-label="Product information">
        <div className="brand-wrap">
          <div className="brand-icon" aria-hidden="true">
            <svg viewBox="0 0 64 64" role="presentation">
              <rect x="12" y="14" width="40" height="36" rx="5" fill="white" />
              <rect x="24" y="8" width="16" height="10" rx="3" fill="none" stroke="white" strokeWidth="3" />
              <rect x="30" y="24" width="4" height="16" fill="#0D6E6E" />
              <rect x="24" y="30" width="16" height="4" fill="#0D6E6E" />
            </svg>
          </div>
          <h1>Hospital Management System</h1>
          <p>
            Streamlining healthcare operations with precision, security, and
            integrated patient care modules.
          </p>
        </div>
        <div className="plus-grid" aria-hidden="true" />
      </section>

      <section className="form-panel" aria-label="Sign in">
        <div className="form-wrap">
          <h2>Welcome back</h2>
          <p className="subtitle">Sign in to your account</p>

          <form className="login-form" onSubmit={(e) => e.preventDefault()}>
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              defaultValue="admin@hospital.com"
            />

            <label htmlFor="password">Password</label>
            <div className="password-field">
              <input
                id="password"
                name="password"
                type="password"
                defaultValue="password"
              />
              <button type="button" className="icon-button" aria-label="Show password">
                <svg viewBox="0 0 24 24" role="presentation" aria-hidden="true">
                  <path d="M12 5C6.9 5 2.73 8.11 1 12c1.73 3.89 5.9 7 11 7s9.27-3.11 11-7c-1.73-3.89-5.9-7-11-7Zm0 11a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm0-2.2A1.8 1.8 0 1 0 12 10a1.8 1.8 0 0 0 0 3.6Z" />
                </svg>
              </button>
            </div>

            <label htmlFor="role">Role Selector</label>
            <div className="select-field">
              <select id="role" name="role" defaultValue="super-admin">
                <option value="super-admin">Super Admin</option>
                <option value="admin">Admin</option>
                <option value="billing-manager">Billing Manager</option>
              </select>
              <span className="select-icon" aria-hidden="true">⌄</span>
            </div>

            <div className="row-actions">
              <label className="remember-me" htmlFor="remember-me">
                <input id="remember-me" name="remember-me" type="checkbox" />
                Remember me
              </label>
              <a href="#" onClick={(e) => e.preventDefault()}>
                Forgot password?
              </a>
            </div>

            <button type="submit" className="submit-btn">
              Sign In
            </button>

            <p className="footnote">v2.1 — SECURE ADMIN PORTAL</p>
          </form>
        </div>
      </section>
    </main>
  );
}

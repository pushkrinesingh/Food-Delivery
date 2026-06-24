import "./auth.css";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="auth-layout">
      {/* Left Panel — Visual */}
      <div className="auth-visual">
        <div className="auth-visual-content">
          <div className="auth-visual-logo">
            Crave<span>Bite</span>
          </div>
          <p className="auth-visual-tagline">
            Discover the finest cuisines from top-rated restaurants. Premium
            dining delivered straight to your doorstep — fast, fresh, and
            flavorful.
          </p>
          <div className="auth-visual-emojis">
            <span className="auth-emoji">🍕</span>
            <span className="auth-emoji">🍔</span>
            <span className="auth-emoji">🍣</span>
            <span className="auth-emoji">🥗</span>
            <span className="auth-emoji">🧁</span>
          </div>
        </div>
      </div>

      {/* Right Panel — Form */}
      <div className="auth-form-panel">
        <div className="auth-form-wrapper">{children}</div>
      </div>
    </div>
  );
}

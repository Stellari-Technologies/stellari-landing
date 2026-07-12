const APP_URL = import.meta.env.VITE_STELLARI_APP_URL

export default function Navbar() {
  return (
    <nav className="ui-nav">
      <div className="ui-nav__logo">
        <span className="ui-nav__star">★</span>
        Stellari
      </div>
      <div className="ui-nav__links">
        <a href="#">About</a>
        <a href="#">Features</a>
        <a href="#">Overview</a>
      </div>
      <div className="ui-nav__actions">
        <button
          className="ui-btn ui-btn-ghost ui-btn-md"
          onClick={() => (window.location.href = `${APP_URL}/login`)}
          style={{ borderColor: 'var(--color-brand)', color: 'var(--color-brand)' }}
        >
          Log in
        </button>
        <button
          className="ui-btn ui-btn-primary ui-btn-md"
          onClick={() => (window.location.href = `${APP_URL}/signup`)}
        >
          Sign up
        </button>
      </div>
    </nav>
  )
}
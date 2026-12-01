export default function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <a className="brand" href="/" aria-label="Student portal home">
          <span className="brand-logo">S</span>
          <span className="brand-copy">
            <strong>Student<span>Hub</span></strong>
            <small>INFORMATION PORTAL</small>
          </span>
        </a>
        <span className="header-tag"><span className="online-dot" /> Academic Dashboard</span>
      </div>
    </header>
  );
}
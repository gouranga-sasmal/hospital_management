import './TopBar.css';

export default function TopBar({ title, subtitle, leftSlot, rightSlot }) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        {leftSlot}
        <div className="topbar-title-group">
          <h1 className="topbar-title">{title}</h1>
          {subtitle && <span className="topbar-subtitle">{subtitle}</span>}
        </div>
      </div>
      <div className="topbar-right">
        {rightSlot}
        <button className="topbar-icon-btn" aria-label="Notifications" type="button">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
          </svg>
        </button>
        <button className="topbar-icon-btn" aria-label="Search" type="button">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </button>
        <div className="topbar-user">
          <div className="topbar-user-info">
            <span className="topbar-user-name">Sarah Jenkins</span>
            <span className="topbar-user-role">Administrator</span>
          </div>
          <div className="topbar-avatar">SJ</div>
        </div>
      </div>
    </header>
  );
}

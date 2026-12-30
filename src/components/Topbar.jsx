
import { useState } from 'react';
import { Bell, Search, Command, X, FileText } from 'lucide-react';

export default function Topbar({
  title,
  subtitle,
  savedBriefs = [],
  onOpenBrief,
}) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [search, setSearch] = useState('');

  const filteredBriefs = savedBriefs.filter((item) =>
    (item.title || '').toLowerCase().includes(search.toLowerCase())
  );

  return (
    <header className="topbar">
      <div className="mobile-brand">
        BriefReady<span>.</span>
      </div>

      <div className="topbar-heading">
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>

      <div className="topbar-actions">
        <button
          className="search-pill"
          onClick={() => {
            setSearchOpen(!searchOpen);
            setNotificationOpen(false);
          }}
        >
          <Search size={16} />
          <span>Quick search</span>
          <kbd><Command size={11} /> K</kbd>
        </button>

        <button
          className="icon-button"
          aria-label="Notifications"
          onClick={() => {
            setNotificationOpen(!notificationOpen);
            setSearchOpen(false);
          }}
        >
          <Bell size={18} />
          <i />
        </button>
      </div>

      {searchOpen && (
        <div className="topbar-popup">
          <div className="popup-heading">
            <strong>Search project briefs</strong>
            <button onClick={() => setSearchOpen(false)}><X size={16} /></button>
          </div>

          <input
            autoFocus
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Enter project name..."
          />

          <div className="search-results">
            {search.trim() === '' ? (
              <p>Type a project name to search saved briefs.</p>
            ) : filteredBriefs.length > 0 ? (
              filteredBriefs.map((item) => (
                <button
                  className="search-result-item"
                  key={item.id}
                  onClick={() => {
                    onOpenBrief?.(item.id);
                    setSearchOpen(false);
                    setSearch('');
                  }}
                >
                  <FileText size={16} />
                  <span>{item.title}</span>
                </button>
              ))
            ) : (
              <p>No matching briefs found.</p>
            )}
          </div>
        </div>
      )}

      {notificationOpen && (
        <div className="topbar-popup">
          <div className="popup-heading">
            <strong>Notifications</strong>
            <button onClick={() => setNotificationOpen(false)}><X size={16} /></button>
          </div>
          <p>No new notifications.</p>
        </div>
      )}
    </header>
  );
}


import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  PlusSquare,
  FileSearch,
  FileText,
  Sparkles
} from 'lucide-react';

const links = [
  { to: '/', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/new-analysis', label: 'New analysis', icon: PlusSquare },
  { to: '/results', label: 'Analysis results', icon: FileSearch },
  { to: '/brief-editor', label: 'Brief editor', icon: FileText },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand-row">
        <div className="brand-mark">
          <Sparkles size={19} />
        </div>
        <div>
          <div className="brand-name">BriefReady<span>.</span></div>
          <div className="brand-caption">PROJECT CLARITY WORKSPACE</div>
        </div>
      </div>

      <div className="workspace-switch">
        <div className="workspace-avatar">N</div>
        <div className="workspace-copy">
          <strong>NovaForge</strong>
          <span>Team workspace</span>
        </div>
        <span className="chevron">⌄</span>
      </div>

      <div className="nav-label">WORKSPACE</div>

      <nav className="side-nav">
        {links.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `nav-link ${isActive ? 'active' : ''}`
            }
          >
            <Icon size={18} />
            <span>{label}</span>
            {label === 'New analysis' && (
              <span className="nav-plus">+</span>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="help-card">
          <div className="help-icon">✦</div>
          <strong>Start with clarity.</strong>
          <p>
            Turn scattered thoughts into a brief your team can act on.
          </p>
          <NavLink to="/new-analysis">
            Create a brief <span>↗</span>
          </NavLink>
        </div>
      </div>
    </aside>
  );
}


import {
  ArrowUpRight,
  Plus,
  FileText,
  CheckCircle2,
  AlertTriangle,
  CircleHelp,
  Clock3,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

import { useEffect, useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import { Link } from 'react-router-dom';
import { getBriefs } from '../services/api';
export default function Dashboard({ onNew, onOpenBrief }) {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getBriefs()
      .then((data) => {
        setProjects(Array.isArray(data) ? data : []);
        setError('');
      })
      .catch((err) => {
        console.error(err);
        setError('Unable to load saved projects.');
      })
      .finally(() => setLoading(false));
  }, []);

  const total = projects.length;

  const formattedDate = (date) => {
    if (!date) return 'Recently saved';

    const parsed = new Date(date);

    if (Number.isNaN(parsed.getTime())) return 'Recently saved';

    return parsed.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <div className="page-content">

      <section className="welcome-banner">
        <div className="welcome-copy">
          <div className="eyebrow light">YOUR PROJECT CLARITY HUB</div>
          <h2>Good work starts with<br /><em>clear requirements.</em></h2>
          <p>Bring the rough idea. Leave with a brief your team can understand.</p>
          <button className="button button-primary" onClick={onNew}>
            <Plus size={17} /> Start new analysis
          </button>
        </div>

        <div className="banner-art">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="art-document">
            <div className="art-doc-top"><span /><span /><span /></div>
            <div className="art-line long" />
            <div className="art-line medium" />
            <div className="art-chip green-chip">✓ Confirmed</div>
            <div className="art-chip orange-chip">? Needs clarity</div>
            <div className="art-line short" />
          </div>
          <div className="art-spark">✦</div>
        </div>
        <div className="banner-glow" />
      </section>

      <div className="metrics-grid">
        <Metric
          icon={FileText}
          label="Saved briefs"
          value={loading ? '...' : total}
          note="Stored in your database"
          color="orange"
        />

        <Metric
          icon={CheckCircle2}
          label="Workspace status"
          value="Active"
          note="Your project workspace"
          color="green"
        />

        <Metric
          icon={AlertTriangle}
          label="AI analysis"
          value="Available"
          note="Subject to API availability"
          color="amber"
        />

        <Metric
          icon={CircleHelp}
          label="Recent activity"
          value={loading ? '...' : Math.min(total, 5)}
          note="Recently saved briefs"
          color="slate"
        />
      </div>

      <div className="dashboard-grid">

        <section className="panel projects-panel">
          <SectionHeading
            eyebrow="RECENT WORK"
            title="Your saved briefs"
            description="Pick up where you left off."
            action={
              <Link className="text-link" to="/new-analysis">
                New analysis <ArrowUpRight size={15} />
              </Link>
            }
          />

          <div className="project-list">
            {loading ? (
              <p className="dashboard-message">Loading saved briefs...</p>
            ) : error ? (
              <p className="dashboard-message">{error}</p>
            ) : projects.length === 0 ? (
              <div className="dashboard-empty">
                <FileText size={28} />
                <strong>No saved briefs yet</strong>
                <p>Your saved project briefs will appear here.</p>
                <button className="button button-primary" onClick={onNew}>
                  <Plus size={15} /> Create your first brief
                </button>
              </div>
            ) : (
              projects.slice(0, 5).map((project) => (
                <div className="project-row" key={project.id}>
                  <div className="project-file file-orange">
                    <FileText size={19} />
                  </div>

                  <div className="project-info">
                    <strong>{project.title}</strong>
                    <span>{formattedDate(project.createdAt)}</span>
                  </div>

                  <span className="status-pill green">Saved</span>
                  <button
  className="row-arrow"
  aria-label={`Open ${project.title}`}
  onClick={() => onOpenBrief(project.id)}
  type="button"
>
  <ArrowUpRight size={17} />
</button>
                </div>
              ))
            )}
          </div>

          <Link to="/new-analysis" className="all-projects">
            Create another analysis <ArrowRight size={15} />
          </Link>
        </section>

        <aside className="panel tip-panel">
          <div className="tip-icon"><Sparkles size={19} /></div>
          <div className="eyebrow">A BETTER FIRST STEP</div>
          <h3>Don't fill in the blanks. Find them.</h3>
          <p>
            BriefReady keeps client-confirmed details separate from AI
            suggestions, so your team can make decisions with confidence.
          </p>
          <div className="tip-rule" />
          <div className="tip-foot">
            <span className="tip-dot" />
            Built around transparent requirements
          </div>
        </aside>

      </div>

      <div className="bottom-note">
        <Clock3 size={15} />
        Dashboard information is fetched from your database.
      </div>

    </div>
  );
}

function Metric({ icon: Icon, label, value, note, color }) {
  return (
    <div className="metric-card">
      <div className={`metric-icon ${color}`}>
        <Icon size={18} />
      </div>
      <div className="metric-label">{label}</div>
      <div className="metric-value">{value}</div>
      <div className="metric-note">{note}</div>
    </div>
  );
}

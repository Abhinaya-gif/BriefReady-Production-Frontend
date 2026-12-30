
import { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  FileText,
  Save,
  ShieldCheck,
  Sparkles
} from 'lucide-react';

import SectionHeading from '../components/SectionHeading';
import { saveBrief } from '../services/api';

export default function BriefEditor({ analysis, brief, setBrief }) {
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const copy = async () => {
    await navigator.clipboard?.writeText(brief);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const download = () => {
    const blob = new Blob([brief], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');

    a.href = url;
    a.download = 'briefready-project-brief.md';
    a.click();

    URL.revokeObjectURL(url);
  };

  
const handleSave = async () => {
  if (!brief.trim()) {
    setError('Your project brief is empty.');
    return;
  }

  if (!analysis?.originalRequest?.trim()) {
    setError('Original project request is missing. Please run the analysis again.');
    return;
  }

  setSaving(true);
  setError('');

  try {
    await saveBrief({
      title: analysis?.title || 'Untitled Project',
      originalRequest: analysis.originalRequest,
      briefMarkdown: brief,
    });

    setSaved(true);
    setError('');
  } catch (err) {
    setSaved(false);
    setError(err.message || 'Unable to save your brief.');
  } finally {
    setSaving(false);
  }
};


  return (
    <div className="page-content">
      <div className="editor-title-row">
        <SectionHeading
          eyebrow="STEP 03 · DOCUMENT"
          title="Your project brief"
          description="Edit the document below. Anything not confirmed by the client stays clearly marked for follow-up."
        />

        <div className="editor-actions">
          <button className="button button-secondary" onClick={copy}>
            <Copy size={15} />
            {copied ? 'Copied' : 'Copy brief'}
          </button>

          <button className="button button-primary" onClick={download}>
            <Download size={15} />
            Export .md
          </button>
        </div>
      </div>

      <div className="editor-layout">
        <section className="panel document-panel">
          <div className="document-toolbar">
            <div className="doc-name">
              <div className="doc-icon">
                <FileText size={17} />
              </div>

              <div>
                <strong>Project brief</strong>
                <span>Editable document · Markdown</span>
              </div>
            </div>

            <span className="saved-state">
              <span />
              {saved ? 'Saved to database' : 'Unsaved changes'}
            </span>
          </div>

          <textarea
            className="brief-textarea"
            value={brief}
            onChange={(e) => {
              setBrief(e.target.value);
              setSaved(false);
              setError('');
            }}
            spellCheck="false"
          />

          <div className="document-footer">
            <span>
              {brief.trim().split(/\s+/).filter(Boolean).length} words
            </span>

            <button
              className="button button-primary"
              onClick={handleSave}
              disabled={saving}
            >
              <Save size={15} />
              {saving ? 'Saving...' : 'Save changes'}
            </button>
          </div>

          {error && (
            <p style={{ color: '#dc2626', padding: '0 16px' }}>
              {error}
            </p>
          )}
        </section>

        <aside className="editor-aside">
          <div className="panel side-info-card">
            <div className="side-info-icon">
              <ShieldCheck size={18} />
            </div>

            <h3>Clarity guardrail</h3>
            <p>
              Keep confirmed details separate from assumptions.
              Review every “To be confirmed” item with the client.
            </p>

            <div className="guardrail-line">
              <Check size={14} /> Source-aware content
            </div>

            <div className="guardrail-line">
              <Check size={14} /> Human-reviewed before sharing
            </div>
          </div>

          <div className="panel side-info-card">
            <div className="eyebrow">DOCUMENT CHECK</div>
            <h3>Before you share</h3>

            <ul className="review-list">
              <li>Review confirmed requirements</li>
              <li>Resolve unclear details</li>
              <li>Ask about missing information</li>
              <li>Agree on deliverables and timing</li>
            </ul>
          </div>

          <div className="editor-tip">
            <Sparkles size={16} />
            <span>
              This is a working draft, not client-approved scope.
            </span>
          </div>
        </aside>
      </div>
    </div>
  );
}

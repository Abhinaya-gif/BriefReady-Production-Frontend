
import {
  ArrowRight,
  Check,
  CheckCircle2,
  AlertCircle,
  CircleDashed,
  Quote,
  MessageSquareText,
  Copy,
  Sparkles,
  FileText
} from 'lucide-react';

import SectionHeading from '../components/SectionHeading';

export default function AnalysisResults({
  analysis,
  savedBriefs = [],
  onEdit,
  onOpenBrief
}) {
  // Show saved analyses when no new analysis is selected
  if (!analysis) {
    return (
      <div className="page-content">
        <SectionHeading
          eyebrow="YOUR WORKSPACE"
          title="Saved analysis results"
          description="Review and reopen your previously saved project briefs."
        />

        {savedBriefs.length === 0 ? (
          <div className="panel" style={{ padding: '30px', textAlign: 'center' }}>
            <FileText size={30} />
            <h3>No saved briefs yet</h3>
            <p>Create a new analysis to get started.</p>
          </div>
        ) : (
          <div className="results-columns" style={{ gridTemplateColumns: '1fr' }}>
            {savedBriefs.map((item) => (
              <div className="panel requirement-item" key={item.id}>
                <div className="requirement-title">
                  <FileText size={18} />
                  <strong>{item.title || 'Untitled project'}</strong>
                </div>

                <p className="requirement-detail">
                  {item.originalRequest || 'Previously saved project brief'}
                </p>

                <button
                  className="button button-primary"
                  onClick={() => onOpenBrief(item.id)}
                >
                  Open saved brief <ArrowRight size={16} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  const confirmed = analysis.confirmed || [];
  const unclear = analysis.unclear || [];
  const missing = analysis.missing || [];
  const questions = analysis.questions || [];

  const copyQuestions = async () => {
    await navigator.clipboard?.writeText(
      questions.map((q, i) => `${i + 1}. ${q}`).join('\n')
    );
  };

  return (
    <div className="page-content">
      <div className="results-title-row">
        <SectionHeading
          eyebrow="STEP 02 · ANALYSIS"
          title="Here's what we found"
          description="The request has been organised by certainty. Review the evidence before moving to the brief."
        />

        <button className="button button-primary" onClick={onEdit}>
          Open brief editor <ArrowRight size={16} />
        </button>
      </div>

      <div className="analysis-summary">
        <div className="summary-copy">
          <div className="eyebrow">ANALYSIS SUBJECT</div>
          <h3>{analysis.title}</h3>
          <p>Review the extracted details and resolve open questions with the client.</p>
        </div>

        <div className="summary-score">
          <span>Requirement clarity</span>
          <strong>Needs review</strong>
          <small>Some details remain unresolved</small>
        </div>
      </div>

      <div className="result-counts">
        <Count icon={CheckCircle2} label="Confirmed" value={confirmed.length} color="green" />
        <Count icon={AlertCircle} label="Unclear" value={unclear.length} color="amber" />
        <Count icon={CircleDashed} label="Missing" value={missing.length} color="red" />
      </div>

      <div className="results-columns">
        <section className="panel result-panel">
          <div className="result-heading">
            <div className="result-heading-icon green"><CheckCircle2 size={18} /></div>
            <div><h3>Confirmed</h3><p>Explicitly stated in the request</p></div>
            <span className="count-badge green">{confirmed.length}</span>
          </div>

          {confirmed.map((item, i) => (
            <div className="requirement-item" key={i}>
              <div className="requirement-title">
                <Check size={15} /><strong>{item.title}</strong>
              </div>
              <div className="evidence">
                <Quote size={13} /><span>{item.evidence}</span>
              </div>
            </div>
          ))}
        </section>

        <section className="panel result-panel">
          <div className="result-heading">
            <div className="result-heading-icon amber"><AlertCircle size={18} /></div>
            <div><h3>Unclear</h3><p>Mentioned, but needs more detail</p></div>
            <span className="count-badge amber">{unclear.length}</span>
          </div>

          {unclear.map((item, i) => (
            <div className="requirement-item" key={i}>
              <div className="requirement-title">
                <AlertCircle size={15} /><strong>{item.title}</strong>
              </div>
              <div className="evidence">
                <Quote size={13} /><span>{item.evidence}</span>
              </div>
              <p className="requirement-detail">{item.detail}</p>
            </div>
          ))}
        </section>

        <section className="panel result-panel">
          <div className="result-heading">
            <div className="result-heading-icon red"><CircleDashed size={18} /></div>
            <div><h3>Missing</h3><p>Not provided in the request</p></div>
            <span className="count-badge red">{missing.length}</span>
          </div>

          {missing.map((item, i) => (
            <div className="missing-item" key={i}>
              <span className="missing-bullet" /> {item}
            </div>
          ))}
        </section>
      </div>

      <section className="panel questions-panel">
        <div className="questions-head">
          <div>
            <div className="eyebrow">NEXT CONVERSATION</div>
            <h3><MessageSquareText size={19} /> Questions to ask the client</h3>
            <p>Context-based prompts to close the gaps before development.</p>
          </div>

          <button className="subtle-button" onClick={copyQuestions}>
            <Copy size={14} /> Copy questions
          </button>
        </div>

        <div className="question-list">
          {questions.map((q, i) => (
            <div className="question-row" key={i}>
              <span>{String(i + 1).padStart(2, '0')}</span>
              <p>{q}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="results-disclaimer">
        <Sparkles size={15} />
        AI-assisted analysis can need human review. Confirm interpretations with the client before treating them as final.
      </div>
    </div>
  );
}

function Count({ icon: Icon, label, value, color }) {
  return (
    <div className="count-card">
      <div className={`count-icon ${color}`}><Icon size={17} /></div>
      <div><strong>{value}</strong><span>{label}</span></div>
    </div>
  );
}

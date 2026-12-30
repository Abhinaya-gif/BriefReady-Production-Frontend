import { useState } from 'react';
import { ArrowRight, ClipboardPaste, FileText, Sparkles, WandSparkles, ShieldCheck, RotateCcw } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const sample = 'Create a modern website for my business as soon as possible. I want customers to learn about our services and contact us.';
export default function NewAnalysis({onAnalyse}) {
  const [description,setDescription] = useState('');
  const [loading,setLoading] = useState(false);
  const [error,setError] = useState('');
  const run = async () => {
    if (!description.trim()) { setError('Add a project request before starting the analysis.'); return; }
    setError(''); setLoading(true);
    try { const { analyseProjectRequest } = await import('../services/api'); const result = await analyseProjectRequest(description); onAnalyse(result, description); }
    catch { setError('Something went wrong. Please try again.'); }
    finally { setLoading(false); }
  };
  return <div className="page-content narrow-page">
    <SectionHeading eyebrow="STEP 01 · INPUT" title="Start with the raw request" description="Paste the message exactly as the client sent it. BriefReady will help organise what is known and what still needs a decision."/>
    <div className="analysis-layout">
      <section className="panel input-panel">
        <div className="input-topline"><div className="input-label"><span className="label-icon"><ClipboardPaste size={16}/></span><div><strong>Client project request</strong><small>Original wording works best</small></div></div><span className="optional-tag">TEXT INPUT</span></div>
        <textarea value={description} onChange={e=>setDescription(e.target.value)} placeholder="Paste the client's email, chat message or project description here…"/>
        <div className="input-footer"><span>{description.length} characters</span><button className="subtle-button" onClick={()=>setDescription('')}><RotateCcw size={14}/> Clear text</button></div>
        {error && <div className="inline-error">{error}</div>}
        <div className="input-actions"><div className="privacy-note"><ShieldCheck size={15}/> Review sensitive information before submitting.</div><button className="button button-primary" onClick={run} disabled={loading}>{loading ? <><span className="spinner"/> Analysing request…</> : <>Analyse request <ArrowRight size={16}/></>}</button></div>
      </section>
      <aside className="panel example-panel"><div className="example-icon"><WandSparkles size={18}/></div><div className="eyebrow">NEED A STARTING POINT?</div><h3>Try an example request</h3><p>See how BriefReady separates explicit details from vague language and missing decisions.</p><div className="sample-quote">“{sample}”</div><button className="text-link" onClick={()=>setDescription(sample)}>Use this example <ArrowRight size={15}/></button></aside>
    </div>
    <div className="process-strip"><div className="process-title"><Sparkles size={16}/> WHAT HAPPENS NEXT</div><div className="process-steps"><span><b>01</b> Extract details</span><i/><span><b>02</b> Classify certainty</span><i/><span><b>03</b> Prepare questions</span></div></div>
    <div className="bottom-note"><FileText size={15}/> Your original request is the source of truth. Missing details will not be treated as confirmed.</div>
  </div>;
}
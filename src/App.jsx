
import { useState, useEffect } from 'react';
import {
  Routes,
  Route,
  Navigate,
  useLocation,
  useNavigate,
} from 'react-router-dom';

import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import Dashboard from './pages/Dashboard';
import NewAnalysis from './pages/NewAnalysis';
import AnalysisResults from './pages/AnalysisResults';
import BriefEditor from './pages/BriefEditor';
import { getBriefs, getBriefById } from './services/api';

export default function App() {
  const [analysis, setAnalysis] = useState(null);
  const [brief, setBrief] = useState('');
  const [savedBriefs, setSavedBriefs] = useState([]);
  const [loadingBrief, setLoadingBrief] = useState(false);
  const [openError, setOpenError] = useState('');

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    getBriefs()
      .then((data) => setSavedBriefs(Array.isArray(data) ? data : []))
      .catch((error) =>
        console.error('Could not load saved briefs:', error)
      );
  }, [location.pathname]);

  const pageTitles = {
    '/': ['Workspace overview', 'A clear view of your project requirements.'],
    '/new-analysis': ['New analysis', 'Turn a client request into a clear starting point.'],
    '/results': ['Requirement analysis', 'Review what is confirmed, unclear and still missing.'],
    '/brief-editor': ['Project brief', 'Refine the brief before sharing it with your team.'],
  };

  const [title, subtitle] =
    pageTitles[location.pathname] || pageTitles['/'];

  // Preserve the original client request
  const handleAnalysis = (result, originalRequest) => {
    const updatedAnalysis = {
      ...result,
      originalRequest,
    };

    setAnalysis(updatedAnalysis);

    setBrief([
      '# Project brief',
      '',
      '## Project overview',
      result.title,
      '',
      '## Confirmed requirements',
      ...result.confirmed.map((item) => `- ${item.title}`),
      '',
      '## Unresolved details',
      ...result.unclear.map((item) => `- ${item.title} — To be confirmed`),
      ...result.missing.map((item) => `- ${item} — To be confirmed`),
      '',
      '## Deliverables',
      '- Deliverables — scope to be confirmed',
    ].join('\n'));

    navigate('/results');
  };

  const handleOpenBrief = async (id) => {
    setLoadingBrief(true);
    setOpenError('');

    try {
      const data = await getBriefById(id);

      setBrief(data.briefMarkdown || '');

      setAnalysis({
        title: data.title,
        originalRequest: data.originalRequest,
      });

      navigate('/brief-editor');
    } catch (error) {
      console.error(error);
      setOpenError('Could not open this saved brief. Please try again.');
    } finally {
      setLoadingBrief(false);
    }
  };

  return (
    <div className="app-shell">
      <Sidebar />

      <main className="main-area">
        <Topbar
          title={title}
          subtitle={subtitle}
          savedBriefs={savedBriefs}
          onOpenBrief={handleOpenBrief}
        />

        {loadingBrief && <p>Opening saved brief...</p>}
        {openError && <p role="alert">{openError}</p>}

        <div className="page-wrap">
          <Routes>
            <Route
  path="/"
  element={
    <Dashboard
      onNew={() => navigate('/new-analysis')}
      onOpenBrief={handleOpenBrief}
    />
  }
/>

            <Route
              path="/new-analysis"
              element={<NewAnalysis onAnalyse={handleAnalysis} />}
            />

            
<Route
  path="/results"
  element={
    <AnalysisResults
      analysis={analysis}
      savedBriefs={savedBriefs}
      onEdit={() => navigate('/brief-editor')}
      onOpenBrief={handleOpenBrief}
    />
  }
/>


            <Route
              path="/brief-editor"
              element={
                analysis ? (
                  <BriefEditor
                    analysis={analysis}
                    brief={brief}
                    setBrief={setBrief}
                  />
                ) : (
                  <Navigate to="/new-analysis" replace />
                )
              }
            />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}

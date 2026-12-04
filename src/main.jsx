import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Activity, ArrowRight, BadgeCheck, BarChart3, Check,
  ChevronDown, CircleHelp, Clock3, Crosshair, FileVideo2, LayoutDashboard,
  Menu, Plus, Settings2, ShieldCheck, Sparkles, Target, Upload,
  Video, X,
} from 'lucide-react';
import './style.css';

const navItems = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'analyze', label: 'Analyze video', icon: Video },
  { id: 'sessions', label: 'Sessions', icon: Clock3 },
];

function App() {
  const [active, setActive] = useState('overview');
  const [file, setFile] = useState(null);
  const [videoUrl, setVideoUrl] = useState('');
  const [videoInfo, setVideoInfo] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [notice, setNotice] = useState('');
  const inputRef = useRef(null);

  useEffect(() => () => { if (videoUrl) URL.revokeObjectURL(videoUrl); }, [videoUrl]);

  const chooseFile = (picked) => {
    const next = picked?.[0];
    if (!next) return;
    if (!next.type.startsWith('video/')) {
      setNotice('Choose a video file to continue.');
      window.setTimeout(() => setNotice(''), 3500);
      return;
    }
    if (next.size > 1024 * 1024 * 1024) {
      setNotice('This file is larger than 1 GB. Choose a smaller video.');
      window.setTimeout(() => setNotice(''), 3500);
      return;
    }
    if (videoUrl) URL.revokeObjectURL(videoUrl);
    setFile(next);
    setVideoUrl(URL.createObjectURL(next));
    setVideoInfo(null);
    setActive('analyze');
  };

  const formatSize = (bytes) => bytes < 1024 ** 2
    ? `${Math.max(1, Math.round(bytes / 1024))} KB`
    : `${(bytes / 1024 ** 2).toFixed(1)} MB`;
  const formatDuration = (seconds) => {
    if (!Number.isFinite(seconds)) return '—';
    const mins = Math.floor(seconds / 60);
    return `${mins}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
  };

  const handleAnalyze = () => {
    if (!file) return;
    setNotice('Your video is ready. Computer vision analysis will be available when the model pipeline is connected.');
    window.setTimeout(() => setNotice(''), 6000);
  };

  const pageTitle = active === 'overview' ? 'Player overview' : active === 'sessions' ? 'Sessions' : 'Analyze video';
  const pageDescription = active === 'overview'
    ? 'A clearer view of every rally starts here.'
    : active === 'sessions' ? 'Review your uploaded badminton footage.' : 'Upload a match clip to prepare it for analysis.';

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#overview" onClick={() => setActive('overview')} aria-label="DeepRacket home">
          <span className="brand-mark"><Crosshair size={20} strokeWidth={2.4} /></span>
          <span className="brand-name">deep<span>racket</span></span>
        </a>
        <div className="workspace-label">WORKSPACE</div>
        <div className="workspace-switcher">
          <span className="workspace-avatar">A</span>
          <span className="workspace-copy"><strong>Academy workspace</strong><small>Personal space</small></span>
          <ChevronDown size={15} className="muted-icon" />
        </div>
        <div className="nav-heading">ANALYTICS</div>
        <nav className="main-nav" aria-label="Main navigation">
          {navItems.map(({ id, label, icon: Icon }) => (
            <button key={id} className={`nav-item ${active === id ? 'selected' : ''}`} onClick={() => setActive(id)}>
              <Icon size={17} strokeWidth={1.9} /><span>{label}</span>
              {id === 'sessions' && <span className="nav-count">0</span>}
            </button>
          ))}
        </nav>
        <div className="sidebar-spacer" />
        <div className="sidebar-card">
          <div className="sidebar-card-icon"><Sparkles size={16} /></div>
          <strong>Make every rally count.</strong>
          <p>Upload a clip to start building your player analysis.</p>
          <button onClick={() => { setActive('analyze'); }}>Add a video <ArrowRight size={14} /></button>
        </div>
        <div className="sidebar-footer">
          <button className="footer-link"><CircleHelp size={16} /> Help center</button>
          <button className="footer-link"><Settings2 size={16} /> Settings</button>
          <div className="profile-row"><span className="profile-avatar">JD</span><span><strong>Jordan Davis</strong><small>Coach account</small></span><ChevronDown size={15} className="muted-icon" /></div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <button className="mobile-menu" aria-label="Open menu"><Menu size={20} /></button>
          <div className="breadcrumb"><span>Workspace</span><span className="crumb-slash">/</span><strong>{pageTitle}</strong></div>
          <div className="topbar-actions"><span className="status-pill"><span className="status-dot" />Analysis workspace</span><button className="help-button" aria-label="Help"><CircleHelp size={18} /></button></div>
        </header>
        <div className="page-wrap">
          <div className="page-heading">
            <div><div className="eyebrow"><span className="eyebrow-line" /> BADMINTON PERFORMANCE</div><h1>{pageTitle}</h1><p>{pageDescription}</p></div>
            <button className="primary-button" onClick={() => { setActive('analyze'); }}><Plus size={17} /> New analysis</button>
          </div>

          {active === 'overview' && <>
            <section className="welcome-banner">
              <div className="banner-glow" />
              <div className="banner-content"><div className="banner-label"><Sparkles size={14} /> YOUR COURT, YOUR PROGRESS</div><h2>See the game<br />from a new angle.</h2><p>Turn training footage into a better understanding of movement, shot selection, and court coverage.</p><button className="banner-button" onClick={() => { setActive('analyze'); }}>Upload your first video <ArrowRight size={15} /></button></div>
              <div className="court-art" aria-hidden="true"><div className="court"><i className="court-net"/><i className="court-center"/><i className="court-short"/><i className="court-service left"/><i className="court-service right"/><i className="court-dot"/></div><div className="court-caption"><span className="caption-pulse"/> COURT VIEW <span className="caption-divider"/> READY WHEN YOU ARE</div></div>
            </section>
            <section className="metric-grid" aria-label="Session metrics">
              <Metric icon={Video} label="Sessions analyzed" value="—" hint="Your sessions will show here" tone="mint" />
              <Metric icon={Target} label="Shot breakdown" value="—" hint="Available after analysis" tone="blue" />
              <Metric icon={Activity} label="Movement insights" value="—" hint="Available after analysis" tone="purple" />
              <Metric icon={BarChart3} label="Progress trend" value="—" hint="Build over time" tone="orange" />
            </section>
            <section className="section-card recent-card">
              <div className="section-header"><div><h3>Recent sessions</h3><p>Your analyzed videos will appear here.</p></div><button className="text-button" onClick={() => setActive('sessions')}>View all <ArrowRight size={14} /></button></div>
              <div className="empty-state"><div className="empty-icon"><FileVideo2 size={22} /></div><strong>No sessions yet</strong><span>Upload a badminton video and your session history will start here.</span><button className="secondary-button" onClick={() => { setActive('analyze'); }}><Upload size={15} /> Upload a video</button></div>
            </section>
          </>}

          {active === 'analyze' && <section className="upload-layout">
            <div className="section-card upload-card">
              <div className="section-header upload-heading"><div><h3>Upload match footage</h3><p>Choose a clip from a training session or match.</p></div><span className="step-badge">STEP 01 <span>/ 02</span></span></div>
              {!file ? <div className={`dropzone ${dragging ? 'dragging' : ''}`} onDragOver={(e) => { e.preventDefault(); setDragging(true); }} onDragLeave={() => setDragging(false)} onDrop={(e) => { e.preventDefault(); setDragging(false); chooseFile(e.dataTransfer.files); }} onClick={() => inputRef.current?.click()} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && inputRef.current?.click()}>
                <input ref={inputRef} type="file" accept="video/mp4,video/quicktime,video/webm,video/*" hidden onChange={(e) => chooseFile(e.target.files)} />
                <div className="upload-icon"><Upload size={22} /></div><strong>Drop your video here, or <span>browse files</span></strong><p>MP4, MOV or WebM · Up to 1 GB</p><div className="format-tags"><span>MP4</span><span>MOV</span><span>WEBM</span></div>
              </div> : <div className="video-preview">
                <div className="preview-frame"><video src={videoUrl} controls onLoadedMetadata={(e) => setVideoInfo({ duration: e.currentTarget.duration, width: e.currentTarget.videoWidth, height: e.currentTarget.videoHeight })} /><button className="remove-file" aria-label="Remove video" onClick={() => { setFile(null); setVideoInfo(null); setVideoUrl(''); }}><X size={16} /></button></div>
                <div className="file-details"><div className="file-icon"><FileVideo2 size={19} /></div><div className="file-copy"><strong>{file.name}</strong><span>{formatSize(file.size)}{videoInfo ? ` · ${formatDuration(videoInfo.duration)} · ${videoInfo.width} × ${videoInfo.height}` : ' · Reading video details…'}</span></div><span className="file-ready"><Check size={14} /> Ready</span></div>
                <button className="change-file" onClick={() => inputRef.current?.click()}>Choose a different video</button>
              </div>}
              <div className="upload-divider" />
              <div className="privacy-note"><ShieldCheck size={17} /><span><strong>Your footage stays yours.</strong> Videos are selected locally in this preview. Server upload and analysis will be added with the processing pipeline.</span></div>
            </div>
            <aside className="analysis-aside">
              <div className="section-card checklist-card"><div className="aside-title"><span className="aside-icon"><BadgeCheck size={17} /></span><div><h3>Analysis checklist</h3><p>What DeepRacket will evaluate</p></div></div><Checklist icon={Target} title="Shot classification" text="Smash, drop, net kill, forehand & backhand" /><Checklist icon={Activity} title="Player pose" text="17 body keypoints and movement patterns" /><Checklist icon={Crosshair} title="Court positioning" text="Court line detection and shot placement" /><Checklist icon={BarChart3} title="Session insights" text="Performance summary for coaching review" /><div className="pipeline-note"><span className="pipeline-dot"/>Model pipeline not connected yet</div></div>
              <div className="section-card requirements-card"><h4>For a clearer analysis</h4><ul><li><Check size={14} /> Keep the full court in frame</li><li><Check size={14} /> Use a steady camera angle</li><li><Check size={14} /> Make sure players are visible</li></ul></div>
            </aside>
            <div className="upload-actions"><button className="secondary-button" onClick={() => setActive('overview')}>Cancel</button><button className="primary-button analyze-button" disabled={!file} onClick={handleAnalyze}><Sparkles size={16} /> Prepare analysis <ArrowRight size={15} /></button></div>
          </section>}

          {active === 'sessions' && <section className="section-card sessions-empty"><div className="empty-state"><div className="empty-icon"><FileVideo2 size={22} /></div><strong>No sessions to review</strong><span>When you upload a video, your analysis sessions will appear here.</span><button className="primary-button" onClick={() => setActive('analyze')}><Plus size={16} /> Start an analysis</button></div></section>}
          <footer className="page-footer"><span>DEEPRACKET <span className="footer-version">· PREVIEW</span></span><span>Built for better badminton.</span></footer>
        </div>
      </main>
      {notice && <div className="toast" role="status"><Sparkles size={16} /><span>{notice}</span><button aria-label="Dismiss" onClick={() => setNotice('')}><X size={15} /></button></div>}
    </div>
  );
}

function Metric({ icon: Icon, label, value, hint, tone }) {
  return <div className="metric-card"><div className={`metric-icon ${tone}`}><Icon size={18} /></div><span className="metric-label">{label}</span><strong className="metric-value">{value}</strong><span className="metric-hint">{hint}</span></div>;
}
function Checklist({ icon: Icon, title, text }) {
  return <div className="checklist-row"><span className="checklist-icon"><Icon size={16} /></span><span><strong>{title}</strong><small>{text}</small></span><span className="pending-dot" /></div>;
}

createRoot(document.getElementById('root')).render(<App />);

import React, { useState } from 'react';
import './App.css';
import './Sidebar.css';
import Sidebar from 'react-sidebar';
import QuizComponent from './components/QuizComponent';
import SourceAnalyzer from './components/SourceAnalyzer';
import MisinformationDetector from './components/MisinformationDetector';
import CriticalThinkingModule from './components/CriticalThinkingModule';
import AdaptiveLearningPath from './components/AdaptiveLearningPath';
import TeacherFeatures from './components/TeacherFeatures';
// import { ReactComponent as Logo } from './assets/logo.svg';

function App() {
  const [activeTab, setActiveTab] = useState('quiz');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const onSetSidebarOpen = (open) => {
    setSidebarOpen(open);
  };

  const handleTabClick = (tab) => {
    setActiveTab(tab);
    setSidebarOpen(false);
  };

  const sidebarContent = (
    <nav className="tabs-sidebar">
      <button
        className={activeTab === 'quiz' ? 'active' : ''}
        onClick={() => handleTabClick('quiz')}
      >
        Quiz Intelligents
      </button>
      {/* <button
        className={activeTab === 'analyzer' ? 'active' : ''}
        onClick={() => handleTabClick('analyzer')}
      >
        Analyseur de Source
      </button> */}
      {/* <button
        className={activeTab === 'detector' ? 'active' : ''}
        onClick={() => handleTabClick('detector')}
      >
        Détecteur de Désinformation
      </button> */}
      <button
        className={activeTab === 'critical' ? 'active' : ''}
        onClick={() => handleTabClick('critical')}
      >
        Esprit Critique
      </button>
      <button
        className={activeTab === 'learning' ? 'active' : ''}
        onClick={() => handleTabClick('learning')}
      >
        Parcours Adaptatif
      </button>
      {/* <button
        className={activeTab === 'teacher' ? 'active' : ''}
        onClick={() => handleTabClick('teacher')}
      >
        Espace Enseignant
      </button> */}
    </nav>
  );

  return (
    <div className="App">
      <Sidebar
        sidebar={sidebarContent}
        open={sidebarOpen}
        onSetOpen={onSetSidebarOpen}
        styles={{ sidebar: { background: 'white' } }}
        pullRight={true}
      >
        <header className="app-header" style={{padding: '1rem'}}>
            <button className="sidebar-toggle" onClick={() => onSetSidebarOpen(true)}>
              ☰
            </button>

            <h1 className='logo'>L M I</h1>
          <nav className="tabs">
            <button
              className={activeTab === 'quiz' ? 'active' : ''}
              onClick={() => setActiveTab('quiz')}
            >
              Quiz Intelligents
            </button>
            {/* <button
              className={activeTab === 'analyzer' ? 'active' : ''}
              onClick={() => setActiveTab('analyzer')}
            >
              Analyseur de Source
            </button>
            <button
              className={activeTab === 'detector' ? 'active' : ''}
              onClick={() => setActiveTab('detector')}
            >
              Détecteur de Désinformation
            </button> */}
            <button
              className={activeTab === 'critical' ? 'active' : ''}
              onClick={() => setActiveTab('critical')}
            >
              Esprit Critique
            </button>
            <button
              className={activeTab === 'learning' ? 'active' : ''}
              onClick={() => setActiveTab('learning')}
            >
              Parcours Adaptatif
            </button>
            {/* <button
              className={activeTab === 'teacher' ? 'active' : ''}
              onClick={() => setActiveTab('teacher')}
            >
              Espace Enseignant
            </button> */}
          </nav>
        </header>

        <main className="app-main">
          {activeTab === 'quiz' && <QuizComponent />}
          {activeTab === 'analyzer' && <SourceAnalyzer />}
          {activeTab === 'detector' && <MisinformationDetector />}
          {activeTab === 'critical' && <CriticalThinkingModule />}
          {activeTab === 'learning' && <AdaptiveLearningPath />}
          {activeTab === 'teacher' && <TeacherFeatures />}
        </main>
      </Sidebar>
    </div>
  );
}

export default App;
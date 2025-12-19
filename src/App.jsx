import React, { useState } from 'react';
import './App.css';
import QuizComponent from './components/QuizComponent';
import SourceAnalyzer from './components/SourceAnalyzer';
import MisinformationDetector from './components/MisinformationDetector';
import CriticalThinkingModule from './components/CriticalThinkingModule';
import AdaptiveLearningPath from './components/AdaptiveLearningPath';
import TeacherFeatures from './components/TeacherFeatures';

function App() {
  const [activeTab, setActiveTab] = useState('quiz');

  return (
    <div className="App">
      <header className="app-header">
        <h1>Littératie Médiatique & Informationnelle</h1>
        <nav className="tabs">
          <button
            className={activeTab === 'quiz' ? 'active' : ''}
            onClick={() => setActiveTab('quiz')}
          >
            Quiz Intelligents
          </button>
          <button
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
          </button>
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
          <button
            className={activeTab === 'teacher' ? 'active' : ''}
            onClick={() => setActiveTab('teacher')}
          >
            Espace Enseignant
          </button>
        </nav>
      </header>

      <main className="app-main">
        {activeTab === 'quiz' && <QuizComponent />}
        {activeTab === 'analyzer' && (
          <div className="analyzer-container">
            <SourceAnalyzer />
          </div>
        )}
        {activeTab === 'detector' && (
          <div className="detector-container">
            <MisinformationDetector />
          </div>
        )}
        {activeTab === 'critical' && (
          <div className="critical-thinking-container">
            <CriticalThinkingModule />
          </div>
        )}
        {activeTab === 'learning' && (
          <div className="adaptive-learning-container">
            <AdaptiveLearningPath />
          </div>
        )}
        {activeTab === 'teacher' && (
          <div className="teacher-container">
            <TeacherFeatures />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
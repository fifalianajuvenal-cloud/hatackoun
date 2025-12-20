import React, { useState } from 'react';
import { evaluateSourceCredibility } from '../api/geminiService';
import { formatAIResponse } from '../utils/formatUtils';

const SourceAnalyzer = () => {
  const [sourceText, setSourceText] = useState('');
  const [analysis, setAnalysis] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAnalyze = async () => {
    if (!sourceText.trim()) {
      setError('Veuillez entrer une source à analyser');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const result = await evaluateSourceCredibility(sourceText);
      const formattedResult = formatAIResponse(result);
      setAnalysis(formattedResult);
    } catch (err) {
      console.error('Erreur lors de l\'analyse de la source:', err);
      setError(err.message || 'Erreur lors de l\'analyse de la source');
    } finally {
      setLoading(false);
    }
  };

  const resetAnalysis = () => {
    setSourceText('');
    setAnalysis('');
  };

  return (
    <div className="analyzer-container">
      <h2 className='title-box'>Analyseur de Crédibilité des Sources</h2>
      <p className='para'>Collez un article, une citation ou une information que vous souhaitez évaluer pour sa crédibilité.</p>
      
      <textarea
        value={sourceText}
        onChange={(e) => setSourceText(e.target.value)}
        placeholder="Collez ici l'article, la citation ou l'information à analyser..."
        className="source-input text-input"
      />
      
      <button className="btn-primary" onClick={handleAnalyze} disabled={loading}>
        {loading ? 'Analyse en cours...' : 'Analyser la Source'}
      </button>
      
      {error && <div className="result error">{error}</div>}
      
      {analysis && (
        <div className="analysis-result">
          <h3>Résultats de l'analyse:</h3>
          <pre style={{ whiteSpace: 'pre-wrap', marginTop: '15px' }} className='analyse'>{analysis}</pre>
          <button className="btn-primary" onClick={resetAnalysis} style={{ marginTop: '15px' }}>
            Nouvelle analyse
          </button>
        </div>
      )}
    </div>
  );
};

export default SourceAnalyzer;
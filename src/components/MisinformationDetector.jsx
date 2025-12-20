import React, { useState } from 'react';
import { detectMisinformation } from '../api/geminiService';
import { formatAIResponse } from '../utils/formatUtils';

const MisinformationDetector = () => {
  const [textToAnalyze, setTextToAnalyze] = useState('');
  const [detectionResult, setDetectionResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleDetect = async () => {
    if (!textToAnalyze.trim()) {
      setError('Veuillez entrer un texte à analyser');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const result = await detectMisinformation(textToAnalyze);
      const formattedResult = formatAIResponse(result);
      setDetectionResult(formattedResult);
    } catch (err) {
      console.error('Erreur lors de la détection de la désinformation:', err);
      setError(err.message || 'Erreur lors de la détection de la désinformation');
    } finally {
      setLoading(false);
    }
  };

  const resetDetection = () => {
    setTextToAnalyze('');
    setDetectionResult('');
  };

  return (
    <div className="detector-container">
      <h2 className='title-box'>Détecteur de Désinformation</h2>
      <p className='para'>Analysez un texte pour identifier d'éventuels éléments de désinformation.</p>
      
      <textarea
        value={textToAnalyze}
        onChange={(e) => setTextToAnalyze(e.target.value)}
        placeholder="Collez ici le texte à analyser pour la désinformation..."
        className="misinfo-input text-input"
      />
      
      <button className="btn-primary" onClick={handleDetect} disabled={loading}>
        {loading ? 'Analyse en cours...' : 'Détecter la Désinformation'}
      </button>
      
      {error && <div className="result error">{error}</div>}
      
      {detectionResult && (
        <div className="analysis-result">
          <h3>Résultats de l'analyse de désinformation:</h3>
          <pre style={{ whiteSpace: 'pre-wrap', marginTop: '15px' }}>{detectionResult}</pre>
          <button className="btn-primary" onClick={resetDetection} style={{ marginTop: '15px' }}>
            Nouvelle analyse
          </button>
        </div>
      )}
    </div>
  );
};

export default MisinformationDetector;
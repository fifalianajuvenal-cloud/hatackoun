import React, { useState, useEffect } from 'react';
import { generateContent } from '../api/geminiService';
import { formatAIResponse } from '../utils/formatUtils';

const AdaptiveLearningPath = () => {
  const [learningPaths, setLearningPaths] = useState([]);
  const [selectedPath, setSelectedPath] = useState(null);
  const [userLevel, setUserLevel] = useState('intermediate'); // Débutant, intermédiaire, avancé
  const [completedActivities, setCompletedActivities] = useState([]);
  const [loading, setLoading] = useState(false);

  // Pré-générer quelques parcours d'apprentissage
  useEffect(() => {
    const initializePaths = async () => {
      const pathTitles = [
        "Initiation à la Littératie Numérique",
        "Analyse des Médias Traditionnels vs Numériques",
        "Détection de la Désinformation Politique",
        "Évaluation des Sources d'Information",
        "Techniques de Recherche d'Information Fiable"
      ];
      
      const paths = [];
      for (const title of pathTitles) {
        const path = await generateLearningPath(title);
        if (path) paths.push(path);
      }
      
      setLearningPaths(paths);
    };
    
    initializePaths();
  }, []);

  const generateLearningPath = async (title) => {
    setLoading(true);
    try {
      const prompt = `Crée un parcours d'apprentissage adaptatif sur "${title}". Inclus: 1) Description du parcours, 2) Objectifs d'apprentissage, 3) 5 modules/activités avec ordre de progression, 4) Critères d'évaluation, 5) Recommandations personnalisées basées sur le niveau de l'utilisateur (${userLevel}). Format JSON structuré.`;
      
      const content = await generateContent(prompt);
      
      // Pour cet exemple, nous allons créer un format plus structuré
      // En réalité, nous devrions parser la réponse de l'IA pour obtenir des données structurées
      
      const path = {
        id: Date.now() + Math.random(),
        title: title,
        description: `Un parcours complet sur ${title.toLowerCase()} adapté à votre niveau (${userLevel}).`,
        objectives: [
          "Comprendre les concepts fondamentaux",
          "Appliquer les techniques apprises",
          "Évaluer ses propres compétences",
          "Identifier les sources fiables"
        ],
        modules: [
          { id: 1, title: "Introduction", duration: "15 min", type: "lecture" },
          { id: 2, title: "Concepts clés", duration: "20 min", type: "vidéo" },
          { id: 3, title: "Application pratique", duration: "25 min", type: "activité interactive" },
          { id: 4, title: "Évaluation", duration: "15 min", type: "quiz" },
          { id: 5, title: "Synthèse", duration: "10 min", type: "réflexion" }
        ],
        level: userLevel,
        progress: 0
      };
      
      return path;
    } catch (error) {
      console.error('Erreur lors de la génération du parcours:', error);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const startPath = (path) => {
    setSelectedPath({ ...path, currentModule: 0, userProgress: 0 });
  };

  const completeActivity = (pathId, moduleId) => {
    setCompletedActivities(prev => [...prev, { pathId, moduleId, timestamp: new Date() }]);
    
    if (selectedPath && selectedPath.id === pathId) {
      const nextModule = selectedPath.currentModule + 1;
      const updatedProgress = (nextModule / selectedPath.modules.length) * 100;
      
      setSelectedPath(prev => ({
        ...prev,
        currentModule: nextModule,
        userProgress: updatedProgress
      }));
    }
  };

  const getRecommendations = () => {
    // Basé sur les activités complétées et le niveau de l'utilisateur
    const recommendations = [];
    
    if (completedActivities.length === 0) {
      return ["Commencez par le module d'introduction pour acquérir les bases"];
    }
    
    if (userLevel === 'beginner') {
      recommendations.push("Continuez avec les modules fondamentaux avant d'aller plus loin");
    } else if (userLevel === 'advanced') {
      recommendations.push("Vous pouvez passer directement aux modules avancés");
    }
    
    recommendations.push("N'hésitez pas à réviser les modules précédents si nécessaire");
    
    return recommendations;
  };

  return (
    <div className="adaptive-learning-container" style={{ padding: '20px' }}>
      <h2 className='title-box'>Parcours d'Apprentissage Adaptatif</h2>
      <p className='para'>Nos parcours s'adaptent à votre niveau et à vos progrès pour une expérience d'apprentissage optimale.</p>
      
      <div style={{ marginBottom: '20px' }}>
        <label style={{ marginRight: '10px', color: 'white'}}>Votre niveau :</label>
        <select 
          value={userLevel} 
          onChange={(e) => setUserLevel(e.target.value)}
          style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}
          className='select-level'
        >
          <option value="beginner">Débutant</option>
          <option value="intermediate">Intermédiaire</option>
          <option value="advanced">Avancé</option>
        </select>
      </div>
      
      {loading && (
        <div className="result loading" style={{ padding: '20px', textAlign: 'center' }}>
          Génération des parcours d'apprentissage...
        </div>
      )}
      
      {!selectedPath ? (
        <div>
          <h3 className='title-box'>Choisissez un parcours :</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
            {learningPaths.map(path => (
              <div 
                key={path.id} 
                style={{
                  border: '1px solid #ddd',
                  borderRadius: '8px',
                  padding: '15px',
                  cursor: 'pointer',
                  backgroundColor: '#f8f9ff'
                }}
                onClick={() => startPath(path)}
              >
                <h3 style={{ color: '#2c3e50', marginBottom: '8px' }}>{path.title}</h3>
                <p style={{ color: '#7f8c8d', fontSize: '0.9rem', marginBottom: '10px' }}>{path.description}</p>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{
                    backgroundColor: '#2ecc71',
                    color: 'white',
                    padding: '4px 8px',
                    borderRadius: '12px',
                    fontSize: '0.8rem'
                  }}>
                    {path.level}
                  </span>
                  
                  <span style={{ fontSize: '0.9rem', color: '#7f8c8d' }}>
                    {path.modules.length} modules
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div style={{
          border: '1px solid #ddd',
          borderRadius: '8px',
          padding: '20px',
          backgroundColor: '#f8f9ff',
          marginTop: '20px'
        }}>
          <h2>{selectedPath.title}</h2>
          <p>{selectedPath.description}</p>
          
          <div style={{ marginBottom: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
              <span>Progression: {Math.round(selectedPath.userProgress)}%</span>
              <span>Niveau: {selectedPath.level}</span>
            </div>
            <div style={{ 
              height: '10px', 
              backgroundColor: '#e0e0e0', 
              borderRadius: '5px', 
              overflow: 'hidden' 
            }}>
              <div 
                style={{ 
                  height: '100%', 
                  width: `${selectedPath.userProgress}%`, 
                  backgroundColor: '#3498db', 
                  transition: 'width 0.3s ease' 
                }} 
              />
            </div>
          </div>
          
          {selectedPath.currentModule < selectedPath.modules.length ? (
            <div className="current-module" style={{ marginBottom: '20px' }}>
              <h3>Module {selectedPath.currentModule + 1}: {selectedPath.modules[selectedPath.currentModule]?.title}</h3>
              <p>Type: {selectedPath.modules[selectedPath.currentModule]?.type}</p>
              <p>Durée estimée: {selectedPath.modules[selectedPath.currentModule]?.duration}</p>
              
              <button 
                className="btn-primary" 
                onClick={() => completeActivity(selectedPath.id, selectedPath.modules[selectedPath.currentModule]?.id)}
                style={{ marginTop: '15px' }}
              >
                Marquer comme terminé
              </button>
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '20px' }}>
              <h3>Félicitations! 🎉</h3>
              <p>Vous avez complété ce parcours d'apprentissage.</p>
              <button 
                className="btn-primary" 
                onClick={() => setSelectedPath(null)}
              >
                Choisir un autre parcours
              </button>
            </div>
          )}
          
          <div style={{ marginTop: '30px' }}>
            <h3>Recommandations personnalisées:</h3>
            <ul>
              {getRecommendations().map((rec, idx) => (
                <li key={idx} style={{ marginBottom: '8px' }}>{rec}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdaptiveLearningPath;
import React, { useState, useEffect } from 'react';
import { generateContent } from '../api/geminiService';
import { formatAIResponse } from '../utils/formatUtils';

const CriticalThinkingModule = () => {
  const [modules, setModules] = useState([]);
  const [selectedModule, setSelectedModule] = useState(null);
  const [loading, setLoading] = useState(false);

  // Liste prédéfinie de modules de formation
  const predefinedModules = [
    {
      id: 1,
      title: "Identifier les biais cognitifs",
      description: "Comprendre comment les biais affectent notre jugement",
      category: "Fondamentaux"
    },
    {
      id: 2,
      title: "Analyser les arguments",
      description: "Techniques pour évaluer la force des arguments",
      category: "Analyse"
    },
    {
      id: 3,
      title: "Reconnaître les techniques de manipulation",
      description: "Identifier les tactiques de persuasion trompeuses",
      category: "Détection"
    },
    {
      id: 4,
      title: "Évaluer la qualité des sources",
      description: "Critères pour juger de la fiabilité des informations",
      category: "Évaluation"
    },
    {
      id: 5,
      title: "Recherche d'information efficace",
      description: "Stratégies pour trouver des informations fiables",
      category: "Recherche"
    }
  ];

  const generateModuleContent = async (moduleId) => {
    const module = predefinedModules.find(m => m.id === moduleId);
    
    if (!module) return null;
    
    setLoading(true);
    try {
      const prompt = `Crée un module de formation interactif sur "${module.title}". Inclure: 1) Une introduction claire, 2) 3-4 concepts principaux avec exemples concrets, 3) Des questions de réflexion, 4) Des exercices pratiques, 5) Un résumé et des ressources supplémentaires.`;
      
      const content = await generateContent(prompt);
      const formattedContent = formatAIResponse(content);

      return {
        ...module,
        content: formattedContent,
        dateCreated: new Date().toISOString()
      };
    } catch (error) {
      console.error('Erreur lors de la génération du module:', error);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const loadModule = async (moduleId) => {
    const existingModule = modules.find(m => m.id === moduleId);
    
    if (existingModule) {
      setSelectedModule(existingModule);
      return;
    }
    
    const newModule = await generateModuleContent(moduleId);
    if (newModule) {
      setModules([...modules, newModule]);
      setSelectedModule(newModule);
    }
  };

  return (
    <div className="critical-thinking-container" style={{ padding: '20px' }}>
      <h2 className='title-box'>Modules de Formation à l'Esprit Critique</h2>
      <p className='para'>Développez vos compétences en pensée critique pour mieux analyser l'information.</p>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px', marginBottom: '30px' }}>
        {predefinedModules.map(module => (
          <div 
            key={module.id} 
            style={{
              border: '1px solid #ddd',
              borderRadius: '8px',
              padding: '15px',
              cursor: 'pointer',
              backgroundColor: selectedModule?.id === module.id ? '#edf2ff' : 'white',
              transition: 'background-color 0.3s'
            }}
            onClick={() => loadModule(module.id)}
          >
            <h3 style={{ color: '#2c3e50', marginBottom: '8px' }}>{module.title}</h3>
            <p style={{ color: '#7f8c8d', fontSize: '0.9rem', marginBottom: '8px' }}>{module.description}</p>
            <span style={{
              backgroundColor: '#3498db',
              color: 'white',
              padding: '4px 8px',
              borderRadius: '12px',
              fontSize: '0.8rem'
            }}>
              {module.category}
            </span>
          </div>
        ))}
      </div>
      
      {loading && (
        <div className="result loading" style={{ padding: '20px', textAlign: 'center' }}>
          Génération du module en cours...
        </div>
      )}
      
      {selectedModule && !loading && (
        <div className="module-content" style={{
          border: '1px solid #ddd',
          borderRadius: '8px',
          padding: '20px',
          backgroundColor: '#f8f9ff',
          marginTop: '20px'
        }}>
          <h2 className='title-box'>{selectedModule.title}</h2>
          <div style={{ whiteSpace: 'pre-wrap', lineHeight: '1.8' }}>
            {selectedModule.content}
          </div>
          <button 
            className="btn-primary" 
            onClick={() => setSelectedModule(null)}
            style={{ marginTop: '20px' }}
          >
            Retour aux modules
          </button>
        </div>
      )}
    </div>
  );
};

export default CriticalThinkingModule;
import React, { useState } from 'react';

const TeacherFeatures = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [students, setStudents] = useState([
    { id: 1, name: "Élève 1", progress: 75, lastActivity: "2023-06-15" },
    { id: 2, name: "Élève 2", progress: 45, lastActivity: "2023-06-14" },
    { id: 3, name: "Élève 3", progress: 90, lastActivity: "2023-06-16" },
    { id: 4, name: "Élève 4", progress: 30, lastActivity: "2023-06-10" }
  ]);
  
  const [quizzes, setQuizzes] = useState([
    { id: 1, title: "Quiz sur les réseaux sociaux", avgScore: 78, attempts: 24 },
    { id: 2, title: "Quiz sur les sources d'information", avgScore: 65, attempts: 18 },
    { id: 3, title: "Quiz sur les biais cognitifs", avgScore: 82, attempts: 21 }
  ]);

  const [newQuiz, setNewQuiz] = useState({ title: '', topic: '' });

  const handleCreateQuiz = () => {
    if (newQuiz.title.trim() && newQuiz.topic.trim()) {
      const quiz = {
        id: quizzes.length + 1,
        title: newQuiz.title,
        topic: newQuiz.topic,
        avgScore: 0,
        attempts: 0
      };
      setQuizzes([...quizzes, quiz]);
      setNewQuiz({ title: '', topic: '' });
    }
  };

  return (
    <div className="teacher-container" style={{ padding: '20px' }}>
      <h2 className='title-box'>Espace Enseignant</h2>
      <p className='para'>Outils pour suivre les progrès des élèves et gérer les activités d'apprentissage.</p>
      
      <nav className="teacher-tabs" style={{ display: 'flex', marginBottom: '20px' }}>
        <button 
          style={{
            padding: '10px 20px',
            marginRight: '5px',
            border: activeTab === 'dashboard' ? '2px solid #3498db' : '1px solid #ddd',
            backgroundColor: activeTab === 'dashboard' ? '#edf2ff' : 'white',
            cursor: 'pointer',
            borderRadius: '4px'
          }}
          onClick={() => setActiveTab('dashboard')}
        >
          Tableau de bord
        </button>
        <button 
          style={{
            padding: '10px 20px',
            marginRight: '5px',
            border: activeTab === 'students' ? '2px solid #3498db' : '1px solid #ddd',
            backgroundColor: activeTab === 'students' ? '#edf2ff' : 'white',
            cursor: 'pointer',
            borderRadius: '4px'
          }}
          onClick={() => setActiveTab('students')}
        >
          Élèves
        </button>
        <button 
          style={{
            padding: '10px 20px',
            border: activeTab === 'quizzes' ? '2px solid #3498db' : '1px solid #ddd',
            backgroundColor: activeTab === 'quizzes' ? '#edf2ff' : 'white',
            cursor: 'pointer',
            borderRadius: '4px'
          }}
          onClick={() => setActiveTab('quizzes')}
        >
          Quiz
        </button>
      </nav>
      
      {activeTab === 'dashboard' && (
        <div className="dashboard-content">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '30px' }}>
            <div style={{ 
              border: '1px solid #ddd', 
              borderRadius: '8px', 
              padding: '20px', 
              backgroundColor: '#f8f9ff',
              textAlign: 'center'
            }}>
              <h3 style={{ color: '#2c3e50' }}>{students.length}</h3>
              <p>Élèves inscrits</p>
            </div>
            <div style={{ 
              border: '1px solid #ddd', 
              borderRadius: '8px', 
              padding: '20px', 
              backgroundColor: '#f8f9ff',
              textAlign: 'center'
            }}>
              <h3 style={{ color: '#2c3e50' }}>{quizzes.length}</h3>
              <p>Quiz disponibles</p>
            </div>
            <div style={{ 
              border: '1px solid #ddd', 
              borderRadius: '8px', 
              padding: '20px', 
              backgroundColor: '#f8f9ff',
              textAlign: 'center'
            }}>
              <h3 style={{ color: '#2c3e50' }}>
                {Math.round(students.reduce((acc, student) => acc + student.progress, 0) / students.length) || 0}%
              </h3>
              <p>Progression moyenne</p>
            </div>
            <div style={{ 
              border: '1px solid #ddd', 
              borderRadius: '8px', 
              padding: '20px', 
              backgroundColor: '#f8f9ff',
              textAlign: 'center'
            }}>
              <h3 style={{ color: '#2c3e50' }}>
                {quizzes.reduce((acc, quiz) => acc + quiz.attempts, 0)}
              </h3>
              <p>Total des tentatives</p>
            </div>
          </div>
          
          <div>
            <h3 className='title-box'>Dernières activités</h3>
            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }} className='para'>
              <thead>
                <tr style={{ borderBottom: '2px solid #ddd' }}>
                  <th style={{ textAlign: 'left', padding: '10px' }}>Élève</th>
                  <th style={{ textAlign: 'left', padding: '10px' }}>Activité</th>
                  <th style={{ textAlign: 'left', padding: '10px' }}>Date</th>
                </tr>
              </thead>
              <tbody>
                {students.slice(0, 5).map(student => (
                  <tr key={student.id} style={{ borderBottom: '1px solid #eee' }}>
                    <td style={{ padding: '10px' }}>{student.name}</td>
                    <td style={{ padding: '10px' }}>Progression: {student.progress}%</td>
                    <td style={{ padding: '10px' }}>{student.lastActivity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
      
      {activeTab === 'students' && (
        <div className="students-content">
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }} className='para'>
              <thead>
                <tr style={{ borderBottom: '2px solid #ddd' }}>
                  <th style={{ textAlign: 'left', padding: '10px' }}>Nom</th>
                  <th style={{ textAlign: 'left', padding: '10px' }}>Progression</th>
                  <th style={{ textAlign: 'left', padding: '10px' }}>Dernière activité</th>
                  <th style={{ textAlign: 'left', padding: '10px' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map(student => (
                  <tr key={student.id} style={{ borderBottom: '1px solid #eee' }}>
                    <td style={{ padding: '10px' }}>{student.name}</td>
                    <td style={{ padding: '10px' }}>
                      <div style={{ display: 'flex', alignItems: 'center' }}>
                        <div style={{ 
                          width: '100px', 
                          height: '10px', 
                          backgroundColor: '#e0e0e0', 
                          borderRadius: '5px', 
                          overflow: 'hidden',
                          marginRight: '10px'
                        }}>
                          <div 
                            style={{ 
                              height: '100%', 
                              width: `${student.progress}%`, 
                              backgroundColor: student.progress > 70 ? '#2ecc71' : student.progress > 40 ? '#f39c12' : '#e74c3c' 
                            }} 
                          />
                        </div>
                        <span>{student.progress}%</span>
                      </div>
                    </td>
                    <td style={{ padding: '10px' }}>{student.lastActivity}</td>
                    <td style={{ padding: '10px' }}>
                      <button style={{ 
                        padding: '5px 10px', 
                        backgroundColor: '#3498db', 
                        color: 'white', 
                        border: 'none', 
                        borderRadius: '4px',
                        cursor: 'pointer',
                        marginRight: '5px'
                      }}>
                        Détails
                      </button>
                      <button style={{ 
                        padding: '5px 10px', 
                        backgroundColor: '#2ecc71', 
                        color: 'white', 
                        border: 'none', 
                        borderRadius: '4px',
                        cursor: 'pointer'
                      }}>
                        Message
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
      
      {activeTab === 'quizzes' && (
        <div className="quizzes-content">
          <div style={{ marginBottom: '30px' }}>
            <h3 className='title-box'>Créer un nouveau quiz</h3>
            <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
              <input
                type="text"
                value={newQuiz.title}
                onChange={(e) => setNewQuiz({...newQuiz, title: e.target.value})}
                placeholder="Titre du quiz"
                style={{ flex: 1, padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
              />
              <input
                type="text"
                value={newQuiz.topic}
                onChange={(e) => setNewQuiz({...newQuiz, topic: e.target.value})}
                placeholder="Sujet du quiz"
                style={{ flex: 1, padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
              />
              <button 
                onClick={handleCreateQuiz}
                style={{ 
                  padding: '10px 15px', 
                  backgroundColor: '#3498db', 
                  color: 'white', 
                  border: 'none', 
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                Créer
              </button>
            </div>
          </div>
          
          <h3 className='title-box'>Quiz existants</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
            {quizzes.map(quiz => (
              <div key={quiz.id} style={{
                border: '1px solid #ddd',
                borderRadius: '8px',
                padding: '15px',
                backgroundColor: '#f8f9ff'
              }}>
                <h4 style={{ color: '#2c3e50', marginBottom: '8px' }}>{quiz.title}</h4>
                <p style={{ color: '#7f8c8d', fontSize: '0.9rem', marginBottom: '10px' }}>Sujet: {quiz.topic || 'Non spécifié'}</p>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '15px' }}>
                  <div>
                    <div>Moyenne: {quiz.avgScore}%</div>
                    <div>Tentatives: {quiz.attempts}</div>
                  </div>
                  <div>
                    <button style={{ 
                      padding: '5px 10px', 
                      backgroundColor: '#9b59b6', 
                      color: 'white', 
                      border: 'none', 
                      borderRadius: '4px',
                      cursor: 'pointer',
                      marginRight: '5px'
                    }}>
                      Modifier
                    </button>
                    <button style={{ 
                      padding: '5px 10px', 
                      backgroundColor: '#e74c3c', 
                      color: 'white', 
                      border: 'none', 
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}>
                      Supprimer
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default TeacherFeatures;
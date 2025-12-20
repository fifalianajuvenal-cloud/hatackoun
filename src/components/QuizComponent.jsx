import React, { useState } from 'react';
import { generateMediaLiteracyQuiz } from '../api/geminiService';
import { formatAIResponse } from '../utils/formatUtils';

const QuizComponent = () => {
  const [topic, setTopic] = useState('');
  const [quiz, setQuiz] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Fonction pour extraire les questions du format fourni par l'IA
  const parseQuiz = (quizText) => {
    // Cette fonction analysera le texte brut retourné par l'IA et le convertira en objet structuré
    const questions = [];

    // Diviser le texte en lignes pour faciliter le parsing
    const lines = quizText.split('\n');
    let currentQuestion = null;
    let options = {};

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();

      // Détecter une nouvelle question
      if (line.startsWith('Question') && line.includes(':')) {
        // Sauvegarder la question précédente si elle existe
        if (currentQuestion && Object.keys(options).length === 4) {
          questions.push({
            id: questions.length,
            question: currentQuestion,
            options: options,
            correctAnswer: null
          });
        }

        // Extraire le texte de la nouvelle question
        const questionText = line.substring(line.indexOf(':') + 1).trim();
        currentQuestion = questionText;
        options = {};
      }
      // Détecter les options A, B, C, D
      else if (line.match(/^[A-D]\)/)) {
        const optionLetter = line.charAt(0);
        const optionText = line.substring(3).trim(); // Enlever "A) "
        options[optionLetter] = optionText;
      }
      // Détecter la réponse correcte
      else if (line.startsWith('Réponse correcte:')) {
        const correctAnswer = line.substring('Réponse correcte:'.length).trim().charAt(0);
        if (questions.length > 0) {
          questions[questions.length - 1].correctAnswer = correctAnswer;
        }
      }
    }

    // Sauvegarder la dernière question
    if (currentQuestion && Object.keys(options).length === 4) {
      questions.push({
        id: questions.length,
        question: currentQuestion,
        options: options,
        correctAnswer: null
      });
    }

    return questions;
  };

  const handleGenerateQuiz = async () => {
    if (!topic.trim()) {
      setError('Veuillez entrer un sujet pour le quiz');
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      const quizText = await generateMediaLiteracyQuiz(topic);
      const parsedQuiz = parseQuiz(quizText);
      
      if (parsedQuiz.length === 0) {
        throw new Error('Impossible de générer un quiz pour ce sujet. Veuillez essayer un autre sujet.');
      }
      
      setQuiz(parsedQuiz);
      setCurrentQuestionIndex(0);
      setSelectedAnswers({});
      setShowResults(false);
    } catch (err) {
      console.error('Erreur lors de la génération du quiz:', err);
      setError(err.message || 'Erreur lors de la génération du quiz');
    } finally {
      setLoading(false);
    }
  };

  const handleOptionSelect = (questionId, option) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [questionId]: option
    });
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < quiz.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmitQuiz = () => {
    setShowResults(true);
  };

  const calculateScore = () => {
    if (!quiz) return 0;
    let score = 0;
    quiz.forEach(question => {
      if (selectedAnswers[question.id] === question.correctAnswer) {
        score++;
      }
    });
    return score;
  };

  const resetQuiz = () => {
    setQuiz(null);
    setCurrentQuestionIndex(0);
    setSelectedAnswers({});
    setShowResults(false);
    setTopic('');
  };

  if (showResults && quiz) {
    const score = calculateScore();
    return (
      <div className="quiz-container">
        <h2 className='title-box'>Résultats du Quiz</h2>
        <div className="result success">
          <h3>Votre score: {score}/{quiz.length}</h3>
          <p className='para' style={{color: 'black'}}>{score === quiz.length ? 'Excellent travail!' : score >= quiz.length/2 ? 'Bon travail!' : 'Continuez à pratiquer!'}</p>
        </div>
        
        <div className="review-section">
          <h3 className='title-box'>Révision des réponses:</h3>
          {quiz.map((question, index) => {
            const userAnswer = selectedAnswers[question.id];
            const isCorrect = userAnswer === question.correctAnswer;
            
            return (
              <div key={index} className="question-card">
                <h4>Question {index + 1}: {question.question}</h4>
                <p><strong>Bonne réponse:</strong> {question.options[question.correctAnswer]} ({question.correctAnswer})</p>
                <p><strong>Votre réponse:</strong> {userAnswer ? `${question.options[userAnswer]} (${userAnswer})` : 'Aucune réponse'} 
                  <span style={{color: isCorrect ? 'green' : 'red'}}> {isCorrect ? ' ✓ Correct' : ' ✗ Incorrect'}</span>
                </p>
              </div>
            );
          })}
        </div>
        
        <button className="btn-primary" onClick={resetQuiz}>Faire un autre quiz</button>
      </div>
    );
  }

  return (
    <div className="quiz-container">
      <h2 className='title-box'>Quiz Intelligents sur la Littératie Médiatique</h2>
      
      {!quiz ? (
        <div>
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="Entrez un sujet pour le quiz (ex: réseaux sociaux, sources d'information, biais médiatiques...)"
            className="source-input text-input"
          />
          <button className="btn-primary" onClick={handleGenerateQuiz} disabled={loading}>
            {loading ? 'Génération en cours...' : 'Générer le Quiz'}
          </button>
          {error && <div className="result error">{error}</div>}
        </div>
      ) : (
        <div>
          <div className="question-card">
            <h3>Question {currentQuestionIndex + 1}/{quiz.length}</h3>
            <p className="question-text">{quiz[currentQuestionIndex].question}</p>
            
            {Object.entries(quiz[currentQuestionIndex].options).map(([key, value]) => (
              <label key={key} className={`option ${selectedAnswers[quiz[currentQuestionIndex].id] === key ? 'selected' : ''}`}>
                <input
                  type="radio"
                  name={`question-${quiz[currentQuestionIndex].id}`}
                  value={key}
                  checked={selectedAnswers[quiz[currentQuestionIndex].id] === key}
                  onChange={() => handleOptionSelect(quiz[currentQuestionIndex].id, key)}
                  style={{ display: 'none' }}
                />
                {key}) {value}
              </label>
            ))}
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <button 
              className="btn-primary" 
              onClick={handlePreviousQuestion} 
              disabled={currentQuestionIndex === 0}
            >
              Précédent
            </button>
            
            {currentQuestionIndex < quiz.length - 1 ? (
              <button 
                className="btn-primary" 
                onClick={handleNextQuestion}
                disabled={!selectedAnswers[quiz[currentQuestionIndex].id]}
              >
                Suivant
              </button>
            ) : (
              <button 
                className="btn-primary" 
                onClick={handleSubmitQuiz}
                disabled={!selectedAnswers[quiz[currentQuestionIndex].id]}
              >
                Soumettre le Quiz
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default QuizComponent;
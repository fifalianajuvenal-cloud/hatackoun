import { GoogleGenerativeAI } from '@google/generative-ai';

// Récupérer la clé API depuis les variables d'environnement
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

if (!API_KEY) {
  console.warn('VITE_GEMINI_API_KEY n\'est pas définie dans les variables d\'environnement');
}

const genAI = new GoogleGenerativeAI(API_KEY || '');

const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

// Fonction utilitaire pour nettoyer les réponses de l'IA
const cleanAIResponse = (text) => {
  return text
    // Retirer les caractères de formatage indésirables
    .replace(/^[#]{1,3}\s*/gm, '')
    // Remplacer les listes avec * par des puces plus simples
    .replace(/^\*\s*(.*$)/gm, '• $1')
    // Remplacer les tirets de liste par des puces
    .replace(/^\-\s*(.*$)/gm, '• $1')
    // Nettoyer les séparateurs
    .replace(/^-{3,}$/gm, '')
    // Nettoyer les espaces en trop
    .trim();
};

// Fonction pour générer du contenu avec le modèle Gemini
export const generateContent = async (prompt) => {
  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const rawText = response.text();
    return cleanAIResponse(rawText);
  } catch (error) {
    console.error('Erreur lors de l\'appel à l\'API Gemini:', error);
    throw error;
  }
};

// Fonction pour évaluer la crédibilité d'une source
export const evaluateSourceCredibility = async (sourceText) => {
  const prompt = `Évalue la crédibilité de cette source d'information et identifie les signaux d'alerte potentiels ou les indicateurs de fiabilité. Réponds avec une analyse structurée en 3 points : 1) Signaux d'alerte potentiels, 2) Indicateurs de fiabilité, 3) Conclusion avec un score de crédibilité sur 10.

  Source: "${sourceText}"`;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('Erreur lors de l\'évaluation de la crédibilité:', error);
    throw error;
  }
};

// Fonction pour générer des quiz sur la littératie médiatique
export const generateMediaLiteracyQuiz = async (topic) => {
  const prompt = `Génère un quiz de 5 questions à choix multiples sur la LITTÉRATIE MÉDIATIQUE ET INFORMATIONNELLE en lien avec le thème "${topic}". Les questions doivent porter sur l'évaluation des sources, la détection de la désinformation, l'analyse critique des contenus médiatiques, ou les compétences numériques. Chaque question doit avoir 4 options de réponse (A, B, C, D) et indiquer la bonne réponse. Utilise strictement ce format pour chaque question:

  Question 1: [énoncé de la question]
  A) [option A]
  B) [option B]
  C) [option C]
  D) [option D]
  Réponse correcte: [lettre de la bonne réponse]

  Répète ce format pour les 5 questions.`;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('Erreur lors de la génération du quiz:', error);
    throw error;
  }
};

// Fonction pour détecter la désinformation
export const detectMisinformation = async (text) => {
  const prompt = `Analyse ce texte et identifie s'il contient des éléments de désinformation. Explique pourquoi et propose des sources fiables alternatives pour vérifier les faits.

  Texte: "${text}"`;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('Erreur lors de la détection de la désinformation:', error);
    throw error;
  }
};

export default {
  generateContent,
  evaluateSourceCredibility,
  generateMediaLiteracyQuiz,
  detectMisinformation
};
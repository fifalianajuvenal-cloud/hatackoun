// Fonction utilitaire pour nettoyer et formater les réponses de l'IA
export const formatAIResponse = (rawText) => {
  // Retirer les caractères de formatage indésirables
  let cleanedText = rawText
    // Retirer les marqueurs de titre de niveau 1 (### Titre)
    .replace(/^[#]{1,3}\s*/gm, '')
    // Remplacer les listes avec * par des puces plus lisibles
    .replace(/^\*\s*(.*$)/gm, '• $1')
    // Remplacer les tirets de liste par des puces
    .replace(/^\-\s*(.*$)/gm, '• $1')
    // Remplacer les titres en majuscules suivis de deux points
    .replace(/^(.*)[:：]\s*$/gm, '\n**$1:**\n')
    // Nettoyer les séparateurs de ligne multiples
    .replace(/\\n\s*\\n/g, '\n\n')
    // Remplacer les doubles sauts de ligne par des paragraphes plus clairs
    .replace(/\n\s*\n/g, '\n\n')
    // Nettoyer les espaces en trop
    .trim();

  return cleanedText;
};

// Fonction pour formater les réponses de manière plus structurée
export const formatStructuredResponse = (rawText) => {
  // Remplacer les titres de section en majuscules
  let formatted = rawText
    .replace(/^(.*)[:：]\s*$/gm, '\n**$1:**\n')
    // Remplacer les listes avec * ou -
    .replace(/^\s*[*\-]\s*(.*$)/gm, '• $1')
    // Nettoyer les espaces en trop
    .trim();

  return formatted;
};

// Export par défaut
export default {
  formatAIResponse,
  formatStructuredResponse
};
// server/askQuestion.js
const axios = require('axios');

const askQuestion = async (contextText, question) => {
  const prompt = `
Voici des informations sur notre entreprise et ses produits :

${contextText}

Merci de répondre uniquement en te basant sur ce contenu.

Question : ${question}
Réponse :`.trim();

  try {
    const response = await axios.post(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        model: 'openai/gpt-3.5-turbo',
        messages: [
          { role: 'system', content: 'Tu es un assistant utile.' },
          { role: 'user', content: prompt }
        ],
        temperature: 0.5,
        max_tokens: 500,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          'HTTP-Referer': 'http://localhost:3000',
          'X-Title': 'Mon chatbot PDF',
          'Content-Type': 'application/json',
        },
      }
    );

    const answer = response.data.choices[0].message.content.trim();
    return answer;

  } catch (error) {
    console.error('❌ Erreur dans askQuestion:', error.response?.data || error.message);
    throw error;
  }
};

module.exports = askQuestion;

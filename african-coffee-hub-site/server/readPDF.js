// server/readPDF.js
const fs = require('fs');
const pdf = require('pdf-parse');

const readPDF = async () => {
  const buffer = fs.readFileSync('./data/ressource_chatbot_african_coffee_hub_clean (1).pdf'); // place ton PDF ici
  const data = await pdf(buffer);
  return data.text;
};

module.exports = readPDF;

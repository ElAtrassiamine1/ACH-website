require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const readPDF = require('./readPDF');
const askQuestion = require('./askQuestion');
const axios = require('axios');
const nodemailer = require('nodemailer');
const Mail = require('nodemailer/lib/mailer');

const app = express();
const PORT = process.env.PORT || 5000;

// Configuration avancée du transporteur email
const transporter = nodemailer.createTransport({
  service: process.env.EMAIL_SERVICE || 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  },
  tls: {
    rejectUnauthorized: false // Pour les environnements de développement
  }
});

// Configuration CORS améliorée
app.use(cors({
  origin: ['http://localhost:3000', process.env.FRONTEND_URL].filter(Boolean),
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
}));

// Middleware amélioré
app.use(bodyParser.json({ limit: '10mb' }));
app.use(bodyParser.urlencoded({ extended: true, limit: '10mb' }));

let contextText = '';
let contextEmbedding = [];

// Fonction generateEmbedding (inchangée mais incluse pour complétude)
const generateEmbedding = async (text) => {
  try {
    const response = await axios.post(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        model: 'anthropic/claude-2', // Modèle alternatif
        messages: [{
          role: 'user',
          content: `Convert this text to embedding representation: ${text}`
        }],
        temperature: 0
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
          'HTTP-Referer': process.env.FRONTEND_URL || 'http://localhost:3000',
          'X-Title': 'Mon chatbot PDF',
          'Content-Type': 'application/json'
        }
      }
    );

    // Vous devrez peut-être adapter cette partie selon la réponse du modèle
    return processEmbeddingResponse(response.data);
  } catch (error) {
    console.error("Erreur embedding:", error.message);
    throw error;
  }
};

// Calcul de similarité cosinus (inchangé)
const cosineSimilarity = (a, b) => {
  if (!a.length || !b.length || a.length !== b.length) return 0;
  const dotProduct = a.reduce((sum, val, i) => sum + val * b[i], 0);
  const normA = Math.sqrt(a.reduce((sum, val) => sum + val * val, 0));
  const normB = Math.sqrt(b.reduce((sum, val) => sum + val * val, 0));
  return normA && normB ? dotProduct / (normA * normB) : 0;
};

// Endpoint /ask (inchangé)
app.post('/ask', async (req, res) => {
  try {
    const { question } = req.body;
    if (!question) return res.status(400).json({ error: 'Question requise' });

    if (!contextText) {
      contextText = await readPDF();
    }

    // Contournement: on utilise directement askQuestion sans embeddings
    const answer = await askQuestion(contextText, question);
    res.json({ answer });

  } catch (err) {
    console.error('Erreur endpoint /ask:', err);
    res.status(500).json({ error: 'Erreur lors de la génération de la réponse' });
  }
});

// Endpoint /contact amélioré
app.post('/contact', async (req, res) => {
  try {
    console.log('Données reçues:', req.body); // Log de débogage

    // Extraction des données avec valeurs par défaut
    const { 
      firstName = '', 
      lastName = '', 
      email = '', 
      phone = '', 
      message = '' 
    } = req.body;

    // Création du nom complet
    const name = `${firstName} ${lastName}`.trim();

    // Validation améliorée
    const errors = [];
    if (!name) errors.push('Le nom est requis');
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('Email invalide');
    if (!message.trim()) errors.push('Le message est requis');

    if (errors.length > 0) {
      return res.status(400).json({ 
        error: 'Validation failed',
        details: errors 
      });
    }

    // Configuration de l'email
    const mailOptions = {
      from: `"${name}" <${email}>`,
      to: process.env.ADMIN_EMAIL ,
      replyTo: email,
      subject: `Nouveau message de ${name}`,
      text: `Email: ${email}\nTéléphone: ${phone}\nMessage: ${message}`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6;">
          <h2 style="color: #333;">Nouveau message de contact</h2>
          <p><strong>Nom:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          ${phone ? `<p><strong>Téléphone:</strong> ${phone}</p>` : ''}
          <p><strong>Message:</strong></p>
          <div style="background: #f5f5f5; padding: 10px; border-radius: 5px;">
            ${message.replace(/\n/g, '<br>')}
          </div>
        </div>
      `
    };

    // Envoi de l'email
    await transporter.sendMail(mailOptions);
    
    res.json({ 
      success: true, 
      message: "Votre message a été envoyé avec succès" 
    });

  } catch (error) {
    console.error('Erreur endpoint /contact:', error);
    res.status(500).json({ 
      error: "Une erreur est survenue lors de l'envoi du message",
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// Gestion des erreurs 404
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint non trouvé' });
});

// Gestion globale des erreurs
app.use((err, req, res, next) => {
  console.error('Erreur globale:', err);
  res.status(500).json({ error: 'Une erreur interne est survenue' });
});

app.listen(PORT, () => {
  console.log(`✅ Serveur backend démarré sur http://localhost:${PORT}`);
});
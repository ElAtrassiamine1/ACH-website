import React, { useState } from 'react';
import axios from 'axios';

const Chatbot = () => {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!question.trim()) return;

    setLoading(true);
    setAnswer('');
    
    try {
      const response = await axios.post('http://localhost:5000/ask', {
        question: question
      });
      setAnswer(response.data.answer);
    } catch (error) {
      setAnswer("Désolé, le service chatbot est temporairement indisponible.");
      console.error("API Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`fixed bottom-6 right-6 transition-all duration-300 ${isOpen ? 'w-80' : 'w-16'}`}>
      {isOpen ? (
        <div className="bg-[#24211e] border border-[#965636] rounded-xl p-4 shadow-lg">
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-lg font-bold text-[#e9d5c7]">Coffee Bot</h3>
            <button 
              onClick={() => setIsOpen(false)} 
              className="text-[#965636] hover:text-[#c76017] text-xl"
            >
              ×
            </button>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-3">
            <textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Posez votre question..."
              className="w-full p-2 rounded bg-[#35302c] text-[#e9d5c7] placeholder-[#b2aaa3] min-h-[80px]"
              disabled={loading}
            />
            
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-2 rounded transition ${
                loading 
                  ? 'bg-[#6d4c3d] cursor-not-allowed' 
                  : 'bg-[#965636] hover:bg-[#c76017]'
              }`}
            >
              {loading ? 'Recherche en cours...' : 'Envoyer'}
            </button>
          </form>

          {answer && (
            <div className="mt-4 p-3 bg-[#35302c] rounded text-[#b2aaa3] whitespace-pre-line">
              <strong>Réponse :</strong>
              <p className="mt-1">{answer}</p>
            </div>
          )}
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="w-16 h-16 bg-[#965636] rounded-full flex items-center justify-center shadow-lg hover:bg-[#c76017] transition-all"
          aria-label="Ouvrir le chatbot"
        >
          <span className="text-2xl">☕</span>
        </button>
      )}
    </div>
  );
};

export default Chatbot;
import React from 'react';
import './styles/main.css';
import './styles/chatbot.css'

import Header from './components/Header';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ProductSection from './components/ProductSection';
import ContactForm from './components/ContactForm';
import Chatbot from './components/Chatbot';
import Footer from './components/Footer';
import SustainabilitySection from './components/SustainabilitySection';


// Maintenant les console.log, après tous les imports
console.log('Header:', Header);
console.log('HeroSection:', HeroSection);
console.log('AboutSection:', AboutSection);
console.log('ProductSection:', ProductSection);
console.log('ContactForm:', ContactForm);
console.log('ChatbotWidget:', Chatbot);
console.log('Footer:', Footer);


function App() {
  return (
    <div className="font-body bg-[#161413] min-h-screen">
      <Header />
      <HeroSection />
      <AboutSection />
      <ProductSection />
      <SustainabilitySection />
      <ContactForm />
      <Chatbot />
      <Footer />
    </div>
  );
}

export default App;

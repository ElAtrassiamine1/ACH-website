// components/Header.jsx
import React from 'react';
import Logo from './Logo';

const Header = () => {
   const handleSampleRequest = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      const headerHeight = document.querySelector('header').offsetHeight;
      const sectionPosition = contactSection.getBoundingClientRect().top;
      const offsetPosition = sectionPosition + window.pageYOffset - headerHeight;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };
  return (
    <header className="bg-[#161413cc] backdrop-blur-md border-b border-[#96563688] flex justify-between items-center px-8 py-4">
      {/* Utilisation du composant Logo */}
      <div className="header-logo-container">
  <img 
    src="/images/logo-african-coffee-hub.png"
    className="header-logo-img"
    alt="Logo"
  />
</div>
      
      <nav className="hidden md:flex gap-6 md:gap-8 text-[#e9d5c7] font-medium tracking-wide text-sm md:text-base">
        {["Our Story", "Products", "Sustainability", "Contact"].map((item) => (
          <a
            href={"#" + item.toLowerCase().replace(/\s/g, "")}
            key={item}
            className="hover:text-[#965636] transition-colors"
          >
            {item}
          </a>
        ))}
      </nav>

     <button
        onClick={handleSampleRequest}
        className="hidden md:inline-block rounded-full bg-[#e9d5c7] px-6 py-2 font-bold text-[#161413] shadow-lg hover:shadow-[0_0_20px_#965636] transition-all hover:scale-105"
      >
        Request a Sample
      </button>
    </header>
  );
};

export default Header;
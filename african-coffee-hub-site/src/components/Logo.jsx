// components/Logo.jsx
import React from 'react';

const Logo = ({ size = 'md', className = '', withText = false }) => {
  // Définition des tailles
  const sizeClasses = {
    sm: 'h-8 w-8',
    md: 'h-12 w-12',
    lg: 'h-16 w-16',
    xl: 'h-20 w-20'
  };

  // Texte si withText est true
  const TextElement = () => (
    <span className="text-[#e9d5c7] font-spaceGrotesk font-extrabold text-lg md:text-xl ml-3">
      African Coffee Hub
    </span>
  );

  return (
    <div className={`inline-flex items-center ${className}`}>
      {/* Conteneur logo avec gestion de ratio */}
      <div className={`${sizeClasses[size]} relative flex-shrink-0`}>
        <img
          src="/images/logo-african-coffee-hub.png"
          alt="African Coffee Hub"
          className="absolute inset-0 w-full h-full object-contain"
          loading="eager"
        />
      </div>
      
      {withText && <TextElement />}
    </div>
  );
};

export default Logo;
import React from 'react';

const SustainabilitySection = () => {
  return (
    <section
      id="sustainability"
      className="max-w-6xl mx-auto px-6 md:px-0 py-16 text-[#e9d5c7]"
    >
      <h2 className="section-title font-spaceGrotesk mb-10 text-4xl font-extrabold text-center">
        Our Commitment to Sustainability
      </h2>
      <div className="space-y-8 max-w-4xl mx-auto text-center text-[#b2aaa3]">
        <p>
          At African Coffee Hub, sustainability is at the heart of everything we do.
          We work hand-in-hand with local farmers to promote eco-friendly cultivation
          practices that protect the environment and preserve the natural beauty
          of the Atlas Mountains.
        </p>
        <p>
          Our coffee plantations use organic farming methods, minimize water consumption,
          and maintain biodiversity, ensuring that future generations can enjoy the same
          rich flavors and landscapes.
        </p>
        <p>
          We are proud to support fair trade principles, guaranteeing fair wages
          and safe working conditions for our growers and their communities.
        </p>
      </div>
    </section>
  );
};

export default SustainabilitySection;

import React from "react";

const AboutSection = () => {
  return (
    <section
      id="ourstory"
      className="bg-[#1c1a18] py-20 px-6 md:px-16 text-[#e9d5c7]"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
        {/* Conteneur image optimisé */}
        <div className="w-full md:w-[45%] flex justify-center">
          <div className="about-section-image-container">
            <img
              src="https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?auto=format&fit=crop&w=600&q=80"
              alt="Our Story"
              className="about-section-image"
            />
          </div>
        </div>

        {/* Texte à droite */}
        <div className="w-full md:w-[55%]">
          <h2 className="text-4xl font-extrabold font-spaceGrotesk mb-6">
            Our Story
          </h2>
          <p className="text-[#cbb6a6] leading-relaxed text-lg mb-6">
            Born in the highlands of Morocco, African Coffee Hub is more than a coffee brand – 
            it's a story rooted in soil, heritage, and passion. We collaborate with Amazigh farmers 
            in remote villages, cultivating rare Arabica varietals at high altitudes under forest shade.
          </p>
          <p className="text-[#cbb6a6] leading-relaxed text-lg">
            Every bean tells a story of sustainability, community empowerment, and Moroccan terroir.
            From handpicking to sun-drying, our process honors traditional practices while meeting specialty standards.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
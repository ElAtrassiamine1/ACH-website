import React from "react";

const HeroSection = () => {
  return (
    <section
      id="ourstory"
      className="relative h-[80vh] flex flex-col justify-center items-center text-center px-6 md:px-20"
      style={{
        backgroundImage:
          "linear-gradient(rgba(22,20,19,0.85), rgba(22,20,19,0.85)), url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1470&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <h1 className="text-5xl md:text-6xl font-extrabold font-spaceGrotesk text-[#e9d5c7] drop-shadow-[0_0_12px_rgba(150,86,54,0.7)] mb-4">
        From the Moroccan Atlas to Your Roastery
      </h1>
      <p className="max-w-3xl text-[#b2aaa3] text-lg md:text-xl font-notoSans mb-8">
        Discover the unique taste of high-altitude green coffee, ethically sourced
        from the heart of the Moroccan Atlas Mountains.
      </p>
      
    </section>
  );
};

export default HeroSection;

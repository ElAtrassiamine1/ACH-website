import React from "react";

const products = [
  {
    title: "Atlas Green Bourbon",
    desc: "A rare varietal grown at 1600m in the Imlil Valley, offering a bright acidity and floral notes. Ideal for light roast profiles.",
  },
  {
    title: "Toubkal Typica",
    desc: "Single-origin Typica beans harvested by hand on the southern slopes of Mount Toubkal. Balanced body with stone fruit and spice.",
  },
  {
    title: "Women-Grown Lot",
    desc: "A community lot cultivated exclusively by women farmers in the Aït Bouguemez region, showcasing notes of caramel and dried apricot.",
  },
  {
    title: "Forest Shade-Grown",
    desc: "Grown under native forest canopy at high altitude. Slow-ripened cherries create a rich, chocolatey profile with a smooth finish.",
  },
];

const ProductSection = () => {
  return (
    <section
      id="products"
      className="max-w-6xl mx-auto px-6 md:px-0 py-16 text-[#e9d5c7]"
    >
      <h2 className="section-title font-spaceGrotesk mb-10 text-4xl font-extrabold text-center">
        Our Products
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map(({ title, desc }) => (
          <div
            key={title}
            className="card bg-[#24211e] border border-[#965636] rounded-xl p-6 shadow-lg transition-transform hover:scale-105 hover:shadow-[0_0_20px_#965636]"
          >
            <h3 className="font-spaceGrotesk text-2xl font-bold mb-3">{title}</h3>
            <p className="text-[#b2aaa3]">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductSection;

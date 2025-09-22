"use client";

export default function About() {
  return (
    <section id="about" className="px-10 py-20 bg-gray-950">
      <h3 className="text-3xl font-bold text-center mb-12">About Us</h3>
      <div className="max-w-4xl mx-auto text-center space-y-6 text-gray-300">
        <p>
          Safina Sugar Mills, based in Lalian, Chiniot, is part of{" "}
          <span className="text-yellow-400 font-bold">Thal Industries Corporation Limited</span>.  
          Since 1954, we have been delivering excellence in sugar production with 
          state-of-the-art technology and commitment to sustainability.
        </p>
        <p>
          With a crushing capacity of <span className="font-bold">8,000 TCD</span>, 
          we produce high-quality refined sugar, molasses, and also generate renewable 
          power through bagasse-based co-generation.
        </p>
      </div>
    </section>
  );
}

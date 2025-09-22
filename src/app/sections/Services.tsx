"use client";

export default function Services() {
  return (
    <section id="services" className="px-10 py-20 bg-gray-950">
      <h3 className="text-3xl font-bold text-center mb-12">Our Products & Services</h3>
      <div className="grid md:grid-cols-3 gap-8">
        <div className="p-8 bg-gray-800 rounded-xl text-center hover:shadow-yellow-400/40 transition">
          <h4 className="text-xl font-semibold mb-4">Refined Sugar</h4>
          <p className="text-gray-400">High-grade sugar for domestic and industrial use.</p>
        </div>
        <div className="p-8 bg-gray-800 rounded-xl text-center hover:shadow-yellow-400/40 transition">
          <h4 className="text-xl font-semibold mb-4">Molasses</h4>
          <p className="text-gray-400">Premium molasses used in ethanol and other industries.</p>
        </div>
        <div className="p-8 bg-gray-800 rounded-xl text-center hover:shadow-yellow-400/40 transition">
          <h4 className="text-xl font-semibold mb-4">Bio Energy</h4>
          <p className="text-gray-400">Sustainable bagasse-based power generation.</p>
        </div>
      </div>
    </section>
  );
}

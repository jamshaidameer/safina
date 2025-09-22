"use client";

import Image from "next/image";

export default function Work() {
  return (
    <section id="work" className="px-10 py-20 bg-gray-900">
      <h3 className="text-3xl font-bold text-center mb-12">Our Operations</h3>
      <div className="grid md:grid-cols-3 gap-8">
        <div className="p-6 bg-gray-800 rounded-xl shadow hover:shadow-yellow-400/40 transition">
          <Image src="/project1.png" alt="Production" width={400} height={250} className="rounded-lg mb-4 object-cover" />
          <h4 className="text-lg font-semibold">Sugar Production</h4>
          <p className="text-gray-400 text-sm mt-2">Producing premium refined sugar for Pakistan’s growing needs.</p>
        </div>
        <div className="p-6 bg-gray-800 rounded-xl shadow hover:shadow-yellow-400/40 transition">
          <Image src="/project2.png" alt="Energy" width={400} height={250} className="rounded-lg mb-4 object-cover" />
          <h4 className="text-lg font-semibold">Renewable Energy</h4>
          <p className="text-gray-400 text-sm mt-2">Generating eco-friendly electricity from bagasse to support the grid.</p>
        </div>
        <div className="p-6 bg-gray-800 rounded-xl shadow hover:shadow-yellow-400/40 transition">
          <Image src="/project3.png" alt="Research" width={400} height={250} className="rounded-lg mb-4 object-cover" />
          <h4 className="text-lg font-semibold">Innovation</h4>
          <p className="text-gray-400 text-sm mt-2">Investing in technology and research to improve quality and efficiency.</p>
        </div>
      </div>
    </section>
  );
}

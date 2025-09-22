"use client";

import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="hero"
      className="flex-1 grid md:grid-cols-2 gap-10 items-center px-10 py-20"
    >
      <div className="space-y-6">
        <h2 className="text-5xl md:text-6xl font-extrabold leading-tight text-yellow-400">
          Safina Sugar Mills <br /> Lalian
        </h2>
        <p className="text-lg text-gray-300">
          A unit of <span className="text-yellow-400">Thal Industries Corporation</span>, 
          producing high-quality sugar and powering progress since 1954.
        </p>
        <div className="flex gap-4">
          <a
            href="#about"
            className="px-8 py-4 rounded-xl font-semibold shadow-lg bg-yellow-400 text-black hover:bg-yellow-300 transition"
          >
            Learn More
          </a>
          <a
            href="#contact"
            className="px-8 py-4 rounded-xl font-semibold shadow-md bg-transparent border border-gray-500 text-gray-200 hover:bg-gray-800 transition"
          >
            Contact Us
          </a>
        </div>
      </div>

      <div className="rounded-2xl overflow-hidden flex items-center justify-center">
        <Image
          src="/hero.png"
          alt="Safina Sugar Mill"
          width={500}
          height={400}
          className="object-cover rounded-2xl shadow-lg"
        />
      </div>
    </section>
  );
}

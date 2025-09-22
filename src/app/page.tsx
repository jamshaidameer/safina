"use client";

import Hero from "./sections/Hero";
import About from "./sections/About";
import Work from "./sections/Work";
import Services from "./sections/Services";
import Contact from "./sections/Contact";

export default function Home() {
  return (
    <main className="scroll-smooth">
      <Hero />
      <About />
      <Work />
      <Services />
      <Contact />
      <footer className="bg-black text-gray-400 py-6 text-center text-sm">
        © {new Date().getFullYear()} Safina Sugar Mills Lalian. Crafted with passion.
      </footer>
    </main>
  );
}

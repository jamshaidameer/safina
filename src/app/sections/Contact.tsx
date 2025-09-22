"use client";

export default function Contact() {
  return (
    <section id="contact" className="px-10 py-20 text-center">
      <h3 className="text-3xl font-bold mb-6">Contact Us</h3>
      <p className="text-lg text-gray-400 mb-8">
        Safina Sugar Mills, 3 KM Faisalabad-Sargodha Road, Lalian, Chiniot.
      </p>
      <form className="max-w-xl mx-auto space-y-6">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full px-6 py-3 rounded-lg bg-gray-800 border border-gray-600 text-white focus:outline-none focus:border-yellow-400"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full px-6 py-3 rounded-lg bg-gray-800 border border-gray-600 text-white focus:outline-none focus:border-yellow-400"
        />
        <textarea
          placeholder="Your Message"
          rows={5}
          className="w-full px-6 py-3 rounded-lg bg-gray-800 border border-gray-600 text-white focus:outline-none focus:border-yellow-400"
        />
        <button className="w-full px-6 py-3 rounded-lg bg-yellow-400 text-black font-semibold hover:bg-yellow-300 transition">
          Send Message
        </button>
      </form>
    </section>
  );
}

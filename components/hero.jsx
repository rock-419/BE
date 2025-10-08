"use client";

import { motion } from "framer-motion";

export default function Hero() {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <section
      className="relative min-h-[80vh] flex flex-col justify-center items-center text-center px-6 sm:px-12 bg-cover bg-center"
      style={{
        backgroundImage: "url('/images/law.png')",
      }}
    >
      <div className="absolute inset-0 bg-black/50"></div>

      <motion.div
        className="relative z-10 text-white"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight mb-4">
          ТУРШЛАГА, АМЖИЛТ, ҮР ДҮН
        </h1>
        <p className="max-w-2xl text-lg text-neutral-200 mb-8">
          At BE Law Associates, we provide personalized legal solutions with
          integrity, precision, and decades of combined experience.
        </p>
        <button
          onClick={() => scrollToSection("practice")}
          className="bg-white text-neutral-900 px-6 py-3 rounded-full hover:bg-neutral-200 transition"
        >
          Listed Practice Areas
        </button>
      </motion.div>
    </section>
  );
}

"use client";

export default function CTASection() {
  return (
    <section className="py-24 bg-neutral-900 text-white text-center px-6 sm:px-12">
      <h2 className="text-3xl font-semibold mb-6">
        Ready to Discuss Your Case?
      </h2>
      <p className="max-w-2xl mx-auto text-neutral-300 mb-8">
        Contact our team today for a confidential consultation. Let our
        experience work for you.
      </p>
      <button href="/contact" className="bg-white text-neutral-900 px-6 py-3 rounded-full hover:bg-neutral-200 transition">
        Contact Us
      </button>
    </section>
  );
}

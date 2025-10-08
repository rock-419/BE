import { aboutInfo } from "@/app/data/beFirmData";

export default function AboutSmall() {
  return (
    <section className="py-20 bg-neutral-100 flex flex-col items-center px-6 sm:px-12 text-center">
      <h2 className="text-3xl font-semibold mb-6">About Our Firm</h2>
      <p className="max-w-3xl text-neutral-700 leading-relaxed mb-8 line-clamp-4">
        {aboutInfo.description}
      </p>
      <a
        href="/about"
        rel="noopener noreferrer"
        className="inline-block bg-neutral-900 text-white px-6 py-3 rounded-full hover:bg-neutral-800 transition"
      >
        Learn More
      </a>
    </section>
  );
}

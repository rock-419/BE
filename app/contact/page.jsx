export default function Contact() {
  return (
    <section className="py-20 px-6 sm:px-12 bg-neutral-900 text-neutral-100">
      <h2 className="text-3xl font-semibold mb-12 text-center text-purple-200">
        Contact Us
      </h2>

      <div className="flex flex-col lg:flex-row gap-12 max-w-6xl mx-auto">
        <ul className="space-y-4 flex-1 text-left text-lg sm:text-xl">
          <li>
            <span className="font-semibold text-purple-300">Хаяг: </span>
            Улаанбаатар хот, Чингэлтэй дүүрэг, 3-р хороо Макс Товер, 7 давхар,
            706 тоот
          </li>
          <li>
            <span className="font-semibold text-purple-300">Email:</span>{" "}
            info@lrcm.mn
          </li>
          <li>
            <span className="font-semibold text-purple-300">Утас:</span>{" "}
            99115442, 88106076
          </li>
          <li>
            <span className="font-semibold text-purple-300">Байршил:</span> Max
            Tower Bldg, ЧД - 4 хороо, Улаанбаатар 15170
          </li>
        </ul>

        <div className="flex-1 h-[400px] rounded-2xl overflow-hidden shadow-lg border border-neutral-700">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3189.1913298902678!2d106.90880747672128!3d47.91940488973736!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5d96925be2b18aab%3A0x9f24ad2b0fd9ef65!2z0JzQsNC60YEg0KLQsNGD0Y3RgA!5e0!3m2!1smn!2smn!4v1759917628186!5m2!1smn!2smn"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}

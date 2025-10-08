"use client";

import {
  practiceAreasList,
  practiceAreasParagraphs,
} from "@/app/data/beFirmData";
import { motion } from "framer-motion";

export default function PracticeAreas() {
  return (
    <section className="py-20 bg-white px-6 sm:px-12">
      <h2 className="text-3xl font-semibold text-center mb-12">
        Our Practice Areas
      </h2>

      <div className="grid lg:grid-cols-[1.3fr_1fr] gap-10 items-stretch">
        {/*left column (lists)*/}
        <div className="flex flex-col justify-between gap-8">
          {practiceAreasList.map((listSection, i) => (
            <motion.div
              key={i}
              className="flex-1 border rounded-2xl p-8 shadow-sm hover:shadow-md transition text-left bg-neutral-50 flex flex-col"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <h3 className="text-xl font-semibold mb-4 text-center">
                {listSection.title}
              </h3>
              <ul className="list-disc list-inside text-neutral-700 space-y-2 flex-1">
                {listSection.lists.map((item, j) => (
                  <li key={j} className="line-clamp-1">
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/*right column (paragraphs)*/}
        <div className="flex flex-col justify-between gap-6">
          {practiceAreasParagraphs.map((section, e) => (
            <motion.div
              key={e}
              className="flex-1 border rounded-2xl p-6 shadow-sm hover:shadow-md transition text-left bg-neutral-50 flex flex-col"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: e * 0.1 }}
            >
              <h3 className="text-lg font-semibold mb-2 text-center">
                {section.title}
              </h3>
              <p className="text-neutral-600 text-sm leading-relaxed line-clamp-4 flex-1">
                {section.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

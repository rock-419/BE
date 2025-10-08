"use client";

import { aboutInfo, ourTeamInfo } from "../data/beFirmData";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <>
      <section className="py-20 flex flex-col items-center px-6 sm:px-12 text-center">
        <h2 className="text-3xl font-semibold mb-6">About Our Firm</h2>
        <p className="max-w-3xl text-neutral-700 leading-relaxed mb-8">
          {aboutInfo.description}
        </p>
      </section>

      <section className="py-20 text-center px-6 sm:px-12">
        <h2 className="text-3xl font-semibold mb-12">Meet Our Team</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {ourTeamInfo.map((member, i) => (
            <motion.div
              key={i}
              className="border rounded-2xl p-8 shadow-sm "
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <p className="italic text-white mb-4">{member.quote}</p>
              <p className="font-medium text-blue-800">{member.author}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}

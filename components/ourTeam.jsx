"use client";

import { ourTeamInfo } from "@/app/data/beFirmData";
import { motion } from "framer-motion";

export default function OurTeam() {
  return (
    <section className="py-20 bg-white text-center px-6 sm:px-12">
      <h2 className="text-3xl font-semibold mb-12">Meet Our Team</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {ourTeamInfo.map((member, i) => (
          <motion.div
            key={i}
            className="border rounded-2xl p-8 shadow-sm bg-neutral-50"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
          >
            <p className="italic text-neutral-700 line-clamp-2 mb-4">{member.quote}</p>
            <p className="font-medium text-neutral-900">{member.author}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

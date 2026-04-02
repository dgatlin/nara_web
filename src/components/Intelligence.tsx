"use client";

import { motion } from "framer-motion";

const items = [
  {
    label: "SMART CONNECTIONS",
    description:
      "Find peers, collaborators, or friends, not just travelers. Nara+ surfaces who you need, when you need them.",
  },
  {
    label: "HYPERLOCAL EXPLORATION",
    description:
      "Curated layers on cities for work, play, and creativity so local context feels personal and useful.",
  },
  {
    label: "THE OMNI-FEED",
    description:
      "Share and discover multi-modal content, project ideas, skill sharing, and vibrant moments across your global community.",
  },
];

export default function Intelligence() {
  return (
    <section id="explore" className="bg-white py-12">
      <div className="px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-8 text-center"
        >
          <h2 className="text-[22px] font-black uppercase tracking-wide text-gray-900 md:text-[26px]">
            NARA+ Intelligence
          </h2>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-3 md:gap-10">
          {items.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <h3 className="mb-2 text-[11px] font-black uppercase tracking-[0.12em] text-gray-900">
                {item.label}
              </h3>
              <p className="text-[12px] leading-relaxed text-gray-500">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 flex justify-center gap-2">
          {[0, 1, 2].map((index) => (
            <div
              key={index}
              className={index === 0 ? "gradient-bg h-2 w-6 rounded-full" : "h-2 w-2 rounded-full bg-gray-200"}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

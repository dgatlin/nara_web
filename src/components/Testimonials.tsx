"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const testimonials = [
  {
    quote: "A place where serendipity and strategy meet.",
    name: "Alex",
    role: "Creator",
    city: "Berlin",
    color: "#6C3FD4",
  },
  {
    quote:
      "I had no idea how powerful hyper-local connections could be until NARA+. It completely transformed how I work remotely.",
    name: "Priya M.",
    role: "Product Designer",
    city: "Bali",
    color: "#4A90D9",
  },
  {
    quote:
      "Finally, an app that understands that travel isn't just sightseeing — it's about the people and projects that shape your life.",
    name: "Tom K.",
    role: "Startup Founder",
    city: "Lisbon",
    color: "#2DD4BF",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  return (
    <section className="bg-white py-10">
      <div className="px-6">
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="text-center"
            >
              <div
                className="mb-3 select-none text-4xl font-black leading-none"
                style={{ color: testimonials[current].color, opacity: 0.25 }}
              >
                &ldquo;
              </div>

              <blockquote className="mx-auto mb-4 max-w-xl text-[22px] font-semibold leading-snug text-gray-900 md:text-[28px]">
                {testimonials[current].quote}
              </blockquote>

              <div className="flex items-center justify-center gap-3">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-full font-bold text-white"
                  style={{ backgroundColor: testimonials[current].color }}
                >
                  {testimonials[current].name[0]}
                </div>
                <div className="text-left">
                  <p className="text-[12px] font-bold text-gray-900">
                    {testimonials[current].name}
                    <span className="font-normal text-gray-400">
                      {" "}
                      · {testimonials[current].city}
                    </span>
                  </p>
                  <p className="text-[11px] text-gray-400">{testimonials[current].role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-5 flex justify-center gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrent(index)}
                className={
                  index === current
                    ? "gradient-bg h-2 w-6 rounded-full transition-all duration-300"
                    : "h-2 w-2 rounded-full bg-gray-300 transition-all duration-300 hover:bg-gray-400"
                }
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

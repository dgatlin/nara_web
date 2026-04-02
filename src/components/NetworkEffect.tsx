"use client";

import { motion } from "framer-motion";

const nodes = [
  { id: "profile", icon: "👤", label: "User Profile", sub: "", color: "#6C3FD4", size: 56 },
  { id: "people", icon: "👥", label: "PEOPLE", sub: "Mentorship, projects, social", color: "#4A90D9", size: 64 },
  { id: "world", icon: "🌍", label: "The World", sub: "", color: "#2DD4BF", size: 56 },
  { id: "places", icon: "📍", label: "PLACES", sub: "Local gems, workspaces, curated paths", color: "#6C3FD4", size: 64 },
  { id: "conversations", icon: "💬", label: "CONVERSATIONS", sub: "Threaded, media-rich, intelligent suggestions", color: "#4A90D9", size: 64 },
];

export default function NetworkEffect() {
  return (
    <section id="how-it-works" className="overflow-x-hidden bg-white py-10">
      <div className="px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mb-5 text-center"
        >
          <h2 className="mb-3 text-[18px] font-black uppercase tracking-wide text-gray-900 md:text-[22px]">
            The Unified Network Effect
          </h2>
          <a
            href="#community"
            className="gradient-bg inline-block rounded-full px-5 py-2 text-[10px] font-semibold text-white shadow-lg shadow-purple-200 transition-opacity hover:opacity-90"
          >
            Explore Communities
          </a>
        </motion.div>

        <div className="flex justify-center overflow-x-auto">
          <div className="flex flex-col items-center gap-0 md:flex-row">
            {nodes.map((node, index) => (
              <div key={node.id} className="flex flex-col items-center md:flex-row">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.12, duration: 0.45, type: "spring", stiffness: 220 }}
                  className="flex w-24 flex-col items-center gap-1 text-center"
                >
                  <div
                    className="flex items-center justify-center rounded-full shadow-lg"
                    style={{
                      width: node.size,
                      height: node.size,
                      background: `linear-gradient(135deg, ${node.color}dd, ${node.color}99)`,
                      boxShadow: `0 8px 24px ${node.color}40`,
                    }}
                  >
                    <span style={{ fontSize: node.size * 0.4 }}>{node.icon}</span>
                  </div>
                  <p className="text-[9px] font-bold leading-tight text-gray-800">{node.label}</p>
                  {node.sub ? (
                    <p className="text-[7px] leading-tight text-gray-400">{node.sub}</p>
                  ) : null}
                </motion.div>

                {index < nodes.length - 1 && (
                  <motion.div
                    initial={{ opacity: 0, scaleX: 0 }}
                    whileInView={{ opacity: 1, scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.12 + 0.15, duration: 0.35 }}
                    className="my-3 flex rotate-90 items-center justify-center md:my-0 md:rotate-0"
                    style={{ transformOrigin: "left center" }}
                  >
                    <svg width="34" height="22" viewBox="0 0 48 24" fill="none">
                      <defs>
                        <linearGradient id={`connector-${index}`} x1="0" y1="0" x2="48" y2="0" gradientUnits="userSpaceOnUse">
                          <stop offset="0%" stopColor={nodes[index].color} />
                          <stop offset="100%" stopColor={nodes[index + 1].color} />
                        </linearGradient>
                      </defs>
                      <path
                        d="M4 12 C16 4, 32 4, 44 12"
                        stroke={`url(#connector-${index})`}
                        strokeWidth="2"
                        fill="none"
                        strokeLinecap="round"
                      />
                      <path
                        d="M40 9 L44 12 L40 15"
                        stroke={nodes[index + 1].color}
                        strokeWidth="2"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </motion.div>
                )}
              </div>
            ))}

            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              whileInView={{ opacity: 1, scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ delay: nodes.length * 0.12, duration: 0.35 }}
              className="my-3 flex rotate-90 items-center justify-center md:my-0 md:rotate-0"
            >
              <svg width="34" height="22" viewBox="0 0 48 24" fill="none">
                <defs>
                  <linearGradient id="connector-final" x1="0" y1="0" x2="48" y2="0" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#4A90D9" />
                    <stop offset="100%" stopColor="#6C3FD4" />
                  </linearGradient>
                </defs>
                <path
                  d="M4 12 C16 4, 32 4, 44 12"
                  stroke="url(#connector-final)"
                  strokeWidth="2"
                  fill="none"
                  strokeLinecap="round"
                />
                <path
                  d="M40 9 L44 12 L40 15"
                  stroke="#6C3FD4"
                  strokeWidth="2"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: nodes.length * 0.12 + 0.15, duration: 0.5, type: "spring" }}
              className="flex w-24 flex-col items-center gap-1 text-center"
            >
              <div
                className="flex h-20 w-20 items-center justify-center rounded-full shadow-2xl"
                style={{
                  background: "linear-gradient(135deg, #6C3FD4, #4A90D9)",
                  boxShadow: "0 12px 32px rgba(108,63,212,0.5)",
                }}
              >
                <span style={{ fontSize: 28 }}>⚡</span>
              </div>
              <p className="text-[9px] font-black uppercase leading-tight tracking-wide text-gray-900">
                YOUR LIFE:
                <br />
                <span className="gradient-text">AMPLIFIED.</span>
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

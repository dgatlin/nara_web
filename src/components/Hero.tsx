"use client";

import { motion, type Variants } from "framer-motion";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: index * 0.08,
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  }),
};

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div
        className="pointer-events-none absolute left-0 top-0 h-[380px] w-[380px] rounded-full opacity-[0.06] blur-3xl"
        style={{ background: "radial-gradient(circle, #6C3FD4, transparent)" }}
      />

      <div className="grid w-full gap-5 px-6 py-8 md:grid-cols-[1fr_auto] items-center">
        <div className="max-w-[250px] space-y-4">
          <motion.div variants={fadeUp} custom={0} initial="hidden" animate="show">
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gray-500">
              More Than a Travel App
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            custom={1}
            initial="hidden"
            animate="show"
            className="font-black leading-[0.9] tracking-tight"
            style={{ fontSize: "clamp(2.2rem, 5vw, 3.4rem)" }}
          >
            <span className="block text-gray-900">CONNECT.</span>
            <span className="block text-gray-900">CREATE. LIVE.</span>
            <span className="block text-[0.72em] text-gray-400">BEYOND THE</span>
            <span className="block text-gray-900">DESTINATION.</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            custom={2}
            initial="hidden"
            animate="show"
            className="max-w-[190px] text-[11px] leading-relaxed text-gray-600"
          >
            Nara+ is your catalyst for deeper connections, local exploration,
            and building your global network.
          </motion.p>

          <motion.div variants={fadeUp} custom={3} initial="hidden" animate="show">
            <a
              href="#signup"
              className="gradient-bg inline-block rounded-full px-5 py-2.5 text-[10px] font-semibold text-white shadow-lg shadow-purple-200 transition-opacity hover:opacity-90"
            >
              Get Started: Sign Up
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55, delay: 0.2 }}
          className="hidden items-end justify-end gap-2 md:flex"
        >
          <div
            className="mb-5 h-[210px] w-[96px] self-end overflow-hidden rounded-[1.35rem] border-[3px] border-white shadow-2xl"
            style={{ background: "linear-gradient(160deg, #1E1B4B 0%, #2d2a6e 100%)" }}
          >
            <div className="border-b border-white/10 px-2.5 pb-2 pt-3">
              <p className="text-[8px] font-semibold uppercase tracking-widest text-white/50">
                Chat
              </p>
            </div>
            <div className="mt-1 space-y-1 p-2">
              {[
                { name: "Sofia R.", msg: "Are you free tonight?", color: "#6C3FD4" },
                { name: "Mark T.", msg: "Check out this spot!", color: "#4A90D9" },
                { name: "Priya M.", msg: "Project update", color: "#2DD4BF" },
                { name: "James L.", msg: "See you at the co-work", color: "#8B5CF6" },
              ].map((chat) => (
                <div key={chat.name} className="flex items-center gap-1 rounded-xl bg-white/10 p-1">
                  <div
                    className="flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full text-[6px] font-bold text-white"
                    style={{ backgroundColor: chat.color }}
                  >
                    {chat.name[0]}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-[6px] font-semibold text-white">{chat.name}</p>
                    <p className="truncate text-[5px] text-white/50">{chat.msg}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            className="h-[235px] w-[118px] overflow-hidden rounded-[1.5rem] border-[3px] border-white shadow-2xl"
            style={{ background: "#f8f7ff" }}
          >
            <div className="gradient-bg px-2.5 py-2">
              <div className="flex items-center justify-between">
                <span className="text-[8px] font-bold tracking-wide text-white">NARA+</span>
                <div className="flex items-end gap-[3px]">
                  {[3, 5, 7].map((height) => (
                    <div
                      key={height}
                      className="w-[3px] rounded-sm bg-white"
                      style={{ height }}
                    />
                  ))}
                </div>
              </div>
              <p className="mt-0.5 text-[6px] font-medium text-white/70">Feed</p>
            </div>

            <div className="space-y-1 p-1.5">
              {[
                { user: "Sarah M.", tag: "Nomad", color: "#6C3FD4" },
                { user: "David L.", tag: "Creator", color: "#4A90D9" },
                { user: "Nina R.", tag: "Explorer", color: "#2DD4BF" },
              ].map((item) => (
                <div key={item.user} className="rounded-xl border border-gray-100 bg-white p-1.5 shadow-sm">
                  <div className="mb-1 flex items-center gap-1">
                    <div
                      className="flex h-4 w-4 items-center justify-center rounded-full text-[6px] font-bold text-white"
                      style={{ backgroundColor: item.color }}
                    >
                      {item.user[0]}
                    </div>
                    <div>
                      <p className="text-[6px] font-semibold text-gray-800">{item.user}</p>
                      <p className="text-[5px] text-gray-400">{item.tag}</p>
                    </div>
                  </div>
                  <div
                    className="h-7 w-full rounded-lg"
                    style={{
                      background: `linear-gradient(135deg, ${item.color}25, ${item.color}08)`,
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

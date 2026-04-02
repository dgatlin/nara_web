export default function CommunityStrip() {
  return (
    <section id="community" className="relative overflow-hidden bg-white">
      <div className="grid grid-cols-4 gap-0.5">
        {[
          "linear-gradient(135deg,#d9b4ff,#8bbcff)",
          "linear-gradient(135deg,#f2d3a2,#e8a9c2)",
          "linear-gradient(135deg,#a8d5ff,#6ea0ff)",
          "linear-gradient(135deg,#d8c2ff,#9ec7ff)",
        ].map((background, index) => (
          <div
            key={index}
            className="relative h-28 overflow-hidden md:h-32"
            style={{ background }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            {[...Array(3)].map((_, innerIndex) => (
              <div
                key={innerIndex}
                className="absolute bottom-0 rounded-t-full bg-white/45"
                style={{
                  width: 34 + innerIndex * 12,
                  height: 52 + innerIndex * 10,
                  left: `${10 + innerIndex * 26}%`,
                }}
              />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CommunityStrip from "@/components/CommunityStrip";
import NetworkEffect from "@/components/NetworkEffect";
import Intelligence from "@/components/Intelligence";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[radial-gradient(circle_at_top_left,_rgba(116,156,255,0.35),_transparent_28%),linear-gradient(135deg,_#1a2754_0%,_#2d3c77_36%,_#7b53bb_72%,_#8cc3ff_100%)] px-4 py-6 md:px-8 md:py-8">
      <div className="mx-auto w-full max-w-[620px] overflow-hidden rounded-[26px] bg-white shadow-[0_28px_72px_rgba(15,23,42,0.32)]">
        <Navbar />
        <Hero />
        <CommunityStrip />
        <NetworkEffect />
        <Intelligence />
        <Testimonials />
        <Footer />
      </div>
    </main>
  );
}

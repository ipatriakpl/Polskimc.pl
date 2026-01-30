import { motion } from "framer-motion";
import Navbar from "../components/Navbar"; // ⬅⬅⬅ BRAKOWAŁO
import ShopCard from "../components/ShopCard";
import ServerIPHero from "../components/ServerIPHero";
import ParticleBackground from "../components/ParticleBackground";

export default function Shop() {
  return (
    <div className="relative min-h-screen bg-[#0B0D12] overflow-hidden">
      {/* NAVBAR */}
      <Navbar />

      {/* Particle background */}
      <ParticleBackground />

      {/* Hero with server IP */}
      <ServerIPHero />

      {/* Main content */}
      <motion.main
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="px-10 py-16 relative z-10"
      >
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-extrabold italic mb-4">
            ZAKUP SWOJĄ{" "}
            <span className="text-red-600 drop-shadow-[0_0_25px_rgba(225,6,0,0.85)]">
              RAGNĘ
            </span>
          </h1>

          <p className="text-gray-400 max-w-xl mx-auto">
            Wybierz rangę i ciesz się dodatkowymi możliwościami na serwerze{" "}
            <span className="text-white font-semibold">PolskiMC.pl</span>
          </p>
        </div>

        {/* Shop cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          <ShopCard price={5} />
          <ShopCard price={10} />
          <ShopCard price={25} />
          <ShopCard price={30} popular />
        </div>
      </motion.main>
    </div>
  );
}

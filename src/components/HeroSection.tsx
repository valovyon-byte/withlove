import { motion } from "framer-motion";

interface HeroSectionProps {
  onBegin: () => void;
}

const HeroSection = ({ onBegin }: HeroSectionProps) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-hero overflow-hidden">
      <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-6"
        >
          <span className="text-6xl md:text-7xl"></span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight mb-4"
        >
          To The Love of My Life,{" "}
          <span className="text-gradient-romantic italic">My Love</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="font-body text-lg md:text-xl text-muted-foreground mb-10"
        >
          Here's something special for you on Valentine's Day ❤️
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onBegin}
          className="px-8 py-4 rounded-full bg-gradient-button text-primary-foreground font-body font-semibold text-lg shadow-glow animate-pulse-glow cursor-pointer"
        >
          Click to Begin Our Love Story 💕
        </motion.button>
      </div>
    </section>
  );
};

export default HeroSection;

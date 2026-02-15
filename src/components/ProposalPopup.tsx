import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

const ProposalPopup = () => {
  const [answered, setAnswered] = useState(false);

  const handleYes = () => {
    setAnswered(true);
    // Fire confetti
    const duration = 4000;
    const end = Date.now() + duration;
    const colors = ["#e879a0", "#c084d8", "#f4a0b5", "#ffd700"];

    (function frame() {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors,
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors,
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();
  };

  return (
    <section className="py-20 md:py-32 bg-gradient-hero relative" id="proposal">
      <div className="container mx-auto px-4">
        <AnimatePresence mode="wait">
          {!answered ? (
            <motion.div
              key="question"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="text-center max-w-lg mx-auto"
            >
              <motion.div
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="text-6xl mb-6"
              >
                💖
              </motion.div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
                You make my world complete
              </h2>
              <p className="font-body text-muted-foreground mb-10 text-lg">
                So I have one important question...
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleYes}
                  className="px-8 py-4 rounded-full bg-gradient-button text-primary-foreground font-body font-semibold text-lg shadow-glow"
                >
                  Yes, Forever 💍
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleYes}
                  className="px-8 py-4 rounded-full bg-card border-2 border-primary text-primary font-body font-semibold text-lg shadow-soft"
                >
                  Of Course! 💕
                </motion.button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="answer"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, type: "spring" }}
              className="text-center"
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-7xl md:text-8xl mb-6"
              >
                🎉
              </motion.div>
              <h2 className="font-display text-4xl md:text-6xl font-bold text-gradient-romantic mb-4">
                She Said YES!!! ❤️
              </h2>
              <p className="font-body text-xl text-muted-foreground">
                Together forever and always 💕
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default ProposalPopup;

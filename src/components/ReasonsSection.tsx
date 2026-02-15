import { useState } from "react";
import { motion } from "framer-motion";

const reasons = [
  "Your smile lights up my entire world",
  "The way you laugh at my silly jokes",
  "How you make everything feel like home",
  "Your kindness towards everyone around you",
  "The way you hold my hand",
  "Your beautiful, caring heart",
  "How you always know what to say",
  "The sparkle in your eyes when you're happy",
  "Your strength and resilience inspire me",
  "The way you dance when no one's watching",
  "How you make ordinary days extraordinary",
  "Your passion for the things you love",
  "The comfort of your warm embrace",
  "How you believe in me, even when I don't",
  "Your voice — my favorite sound",
  "The way you care about every little detail",
  "How you make me want to be a better person",
  "Your patience and understanding",
  "The adventures we share together",
  "Simply because you are YOU ❤️",
];

const ReasonsSection = () => {
  const [flippedCards, setFlippedCards] = useState<Set<number>>(new Set());

  const toggleFlip = (index: number) => {
    setFlippedCards((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  return (
    <section className="py-20 md:py-32 bg-muted/30 relative" id="reasons">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
            20 Reasons I Love You 💕
          </h2>
          <p className="font-body text-muted-foreground text-lg">
            Tap each card to reveal a reason
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 max-w-6xl mx-auto">
          {reasons.map((reason, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.03 }}
              onClick={() => toggleFlip(i)}
              className="cursor-pointer perspective-1000"
            >
              <div
                className="relative w-full h-36 md:h-40 transition-transform duration-500"
                style={{
                  transformStyle: "preserve-3d",
                  transform: flippedCards.has(i) ? "rotateY(180deg)" : "rotateY(0)",
                }}
              >
                {/* Front */}
                <div
                  className="absolute inset-0 bg-gradient-card rounded-xl shadow-soft border border-border flex flex-col items-center justify-center p-3"
                  style={{ backfaceVisibility: "hidden" }}
                >
                  <span className="text-3xl mb-2">💗</span>
                  <span className="font-display text-lg font-bold text-primary">#{i + 1}</span>
                </div>
                {/* Back */}
                <div
                  className="absolute inset-0 bg-gradient-romantic rounded-xl shadow-glow flex items-center justify-center p-4"
                  style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
                >
                  <p className="font-body text-xs md:text-sm text-primary-foreground text-center leading-relaxed font-medium">
                    {reason}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReasonsSection;

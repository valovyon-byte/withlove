import { useState, useEffect } from "react";
import { motion } from "framer-motion";

// 💞 Your special date
const START_DATE = new Date("2024-11-11T00:00:00");

const CounterSection = () => {
  const [elapsed, setElapsed] = useState({
    days: 0,
    hours: 0,
    smiles: 0,
  });

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const diff = now.getTime() - START_DATE.getTime();

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor(diff / (1000 * 60 * 60)); // ✅ total hours

      const smiles = days * 100 + Math.floor(Math.random() * 10);

      setElapsed({ days, hours, smiles });
    };

    update();
    const interval = setInterval(update, 1000);

    return () => clearInterval(interval);
  }, []);

  const counters = [
    { label: "Days Together", value: elapsed.days, emoji: "📅" },
    { label: "Hours Together", value: elapsed.hours, emoji: "⏰" },
    { label: "Smiles Shared", value: elapsed.smiles, emoji: "😊" },
  ];

  return (
    <section className="py-20 md:py-32 bg-background" id="counter">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
            Our Love Since November 11, 2024 💞
          </h2>
          <p className="font-body text-muted-foreground text-lg">
            Every hour with you is priceless...
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {counters.map((counter, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="bg-gradient-card rounded-2xl p-8 shadow-soft border border-border text-center"
            >
              <span className="text-4xl mb-4 block">{counter.emoji}</span>

              <motion.span
                key={counter.value}
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                className="font-display text-4xl md:text-5xl font-bold text-gradient-romantic block mb-2"
              >
                {counter.value.toLocaleString()}
              </motion.span>

              <span className="font-body text-muted-foreground">
                {counter.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CounterSection;

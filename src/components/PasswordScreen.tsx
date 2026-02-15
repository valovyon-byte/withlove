import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface PasswordScreenProps {
  onUnlock: () => void;
}

const PasswordScreen = ({ onUnlock }: PasswordScreenProps) => {
  const [input, setInput] = useState("");
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() === "11") {
      onUnlock();
    } else {
      setError(true);
      setTimeout(() => setError(false), 2000);
      setInput("");
    }
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-hero"
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute text-primary"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              fontSize: Math.random() * 24 + 12,
              opacity: 0.15,
            }}
            animate={{ y: [0, -30, 0], rotate: [0, 10, -10, 0] }}
            transition={{ duration: 4 + Math.random() * 3, repeat: Infinity, delay: Math.random() * 3 }}
          >
            ❤️
          </motion.span>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="glass rounded-2xl p-8 md:p-12 mx-4 max-w-md w-full text-center shadow-glow"
      >
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-5xl mb-6"
        >
          💕
        </motion.div>
        <h1 className="font-display text-2xl md:text-3xl text-foreground mb-3">
          A Special Surprise Awaits
        </h1>
        <p className="font-body text-muted-foreground mb-8 text-sm md:text-base">
          Enter the special date to unlock our love story
          hint: its not bday date
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter the magic number..."
            className="w-full px-5 py-3 rounded-xl bg-background border border-border text-center font-body text-lg focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
            autoFocus
          />
          <AnimatePresence>
            {error && (
              <motion.p
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="text-rose-deep text-sm font-body"
              >
                That's not it, my love. Try again! 💔
              </motion.p>
            )}
          </AnimatePresence>
          <motion.button
            type="submit"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="w-full py-3 rounded-xl bg-gradient-button text-primary-foreground font-body font-medium text-lg shadow-glow transition-all"
          >
            Unlock Our Love Story
          </motion.button>
        </form>
      </motion.div>
    </motion.div>
  );
};

export default PasswordScreen;

import { motion } from "framer-motion";

const Footer = () => (
  <footer className="py-12 bg-muted/30 border-t border-border">
    <div className="container mx-auto px-4 text-center">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <p className="font-display text-xl md:text-2xl text-foreground mb-3">
          You are my today and all of my tomorrows 💝
        </p>
        <p className="font-body text-muted-foreground text-sm">
          Made with ❤️ by Your Love
        </p>
        <p className="font-body text-muted-foreground/50 text-xs mt-2">
          Happy Valentine's Day 2025 💕
        </p>
      </motion.div>
    </div>
  </footer>
);

export default Footer;

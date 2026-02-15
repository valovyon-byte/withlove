import { motion } from "framer-motion";

const BackgroundImageSection = () => {
  const backgroundImage = "/Snapchat-399892505.jpg"; // put image in public/images

  return (
    <section
      className="relative h-[70vh] md:h-[85vh] overflow-hidden"
      id="moment"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60" />

      {/* Content */}
      <div className="relative z-10 h-full flex items-end justify-center pb-16 md:pb-24 px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl"
        >
          <h2 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4 drop-shadow-lg">
            Our Beautiful Moment 💕
          </h2>
          <p className="font-body text-base md:text-lg text-white/90 drop-shadow-md">
            A picture is worth a thousand words, but you are worth more than all
            of them
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default BackgroundImageSection;

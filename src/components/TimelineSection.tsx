import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const milestones = [
  {
    title: "First Date",
    emoji: "🌹",
    date: "Butterflies & Bliss",
    image: "/Snapchat-1816294898.jpg",
    description:
      "Mala aaj hi atvan hi ki kiti happy ani excited hoto for the first date temple la gelo mg nantr ek complete round maarlo hoto te lake ch jithe tu mjh bicep hold karun hotis so cute and a complete magical day",
  },
  {
    title: "First Trip",
    emoji: "✈️",
    date: "Adventures Together",
    image: "/firstadventure1.jpeg",
    description:
      "Adventures together mhnje tech vatla je apan waterfall la gelo hoto which was also a masst day for me not trip actually but adventurous hai vatla mala okay.. where i enjoyed a lot tujhya sobat jya nantr apan bhootnath la pn gelo hoto tithe pn yaar masst🤌",
  },
  {
    title: "Funniest Moment",
    emoji: "😂",
    date: "Tears of Laughter",
    image: "/funny.jpg",
    description:
      "Hai vc var hoto apan teva ss ghetla hoto so funny nantr pn itka itka haslo ahe mii 🤣🤣",
  },
  {
    title: "Today ❤️",
    emoji: "💝",
    date: "Still Falling",
    image: "/Snapchat-1812436707.jpg",
    description:
      "I know ki i dont believe in only loving a day but still i have made bcos hai sagla ghosti tula avadtat and wanted ki tu happy ho",
  },
];

const TimelineSection = () => {
  const [selectedMilestone, setSelectedMilestone] = useState(null);

  return (
    <section
      className="py-20 md:py-32 bg-background relative overflow-hidden"
      id="timeline"
    >
      <div className="container mx-auto px-4">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
            Our Love Story 💫
          </h2>
          <p className="font-body text-muted-foreground text-lg">
            Every chapter with you is my favorite
          </p>
        </motion.div>

        {/* Centered Horizontal Timeline */}
        <div className="overflow-x-auto pb-8 scrollbar-hide">
          <div className="flex justify-center">
            <div className="flex gap-6">
              {milestones.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  onClick={() => setSelectedMilestone(i)}
                  className="flex-shrink-0 w-56 md:w-64 cursor-pointer"
                >
                  <div className="bg-gradient-card rounded-2xl p-6 shadow-soft border border-border hover:shadow-glow transition-all duration-300 text-center">
                    <div className="text-4xl mb-3">{m.emoji}</div>
                    <h3 className="font-display text-lg font-semibold text-foreground mb-1">
                      {m.title}
                    </h3>
                    <p className="font-body text-sm text-muted-foreground">
                      {m.date}
                    </p>
                  </div>

                  <div className="flex justify-center mt-4">
                    <div className="w-3 h-3 rounded-full bg-primary shadow-glow" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal */}
        <AnimatePresence>
          {selectedMilestone !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/30 backdrop-blur-sm p-4"
              onClick={() => setSelectedMilestone(null)}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="glass rounded-3xl p-8 max-w-lg w-full shadow-glow"
              >
                <div className="text-center">
                  <span className="text-5xl mb-4 block">
                    {milestones[selectedMilestone].emoji}
                  </span>

                  <h3 className="font-display text-2xl font-bold text-foreground mb-2">
                    {milestones[selectedMilestone].title}
                  </h3>

                  <p className="font-body text-sm text-primary mb-4">
                    {milestones[selectedMilestone].date}
                  </p>

                  <p className="font-body text-foreground/80 leading-relaxed mb-6">
                    {milestones[selectedMilestone].description}
                  </p>

                  {/* Image Section */}
                  <motion.img
                    src={milestones[selectedMilestone].image}
                    alt={milestones[selectedMilestone].title}
                    className="w-full h-56 object-cover rounded-xl mb-6"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                  />

                  <button
                    onClick={() => setSelectedMilestone(null)}
                    className="font-body text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    Close ✕
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};

export default TimelineSection;

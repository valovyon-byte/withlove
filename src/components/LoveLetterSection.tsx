// import { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";

// const letterText = `My Dearest Love,

// Firstly i want to say sorry for yesterday's stuff I'm sorry.
// I dont know ky bolu cos recently khub ky ky ani khub vichitra challa ahe sagla but still yeah yevdach sangaych ahe ki 
// though mii khub vichitra jhalo ahe but mjh prem ajun hi tevdach ahe ajun hi koni pn tujh place nhi gheu sakat kadhich nhi mhnje kadhich nhi.
// Ani ho mii sangto khub vela sodto nako hai ani te but mii nhi rahu sakat yaar but mii ky karu sang ani ho raaget mii khub ky ky bolto but tujhya 
// sathi je prem ahe that's more something you can even think off.
// Ani ky sangu ata im completely blank right now but yeah I always Love you a Lot bebbu ani mii bebbu nhi hai nhi ani te nhi mhtlis na maaren tula
// kalla na ahees ani kaayam ch asnar kalla na.. 
// One more time Love you so much 🫶💕 
// Will you always be my Valentine? 

// Forever Yours,
// With All My Love ❤️`;

// const LoveLetterSection = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [displayedText, setDisplayedText] = useState("");
//   const [isTyping, setIsTyping] = useState(false);

//   useEffect(() => {
//   if (!isOpen) return;

//   setDisplayedText("");
//   setIsTyping(true);

//   let index = 0;

//   const type = () => {
//     if (index < letterText.length) {
//       setDisplayedText(letterText.slice(0, index + 1));
//       index++;
//       setTimeout(type, 18);
//     } else {
//       setIsTyping(false);
//     }
//   };

//   type();
// }, [isOpen]);


//   return (
//     <section className="py-20 md:py-32 bg-muted/30" id="letter">
//       <div className="container mx-auto px-4">
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="text-center mb-12"
//         >
//           <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
//             A Love Letter For You 💌
//           </h2>
//           <p className="font-body text-muted-foreground text-lg">
//             Click the envelope to read my heart
//           </p>
//         </motion.div>

//         <div className="flex justify-center">
//           <AnimatePresence mode="wait">
//             {!isOpen ? (
//               <motion.div
//                 key="envelope"
//                 initial={{ opacity: 0, scale: 0.8 }}
//                 animate={{ opacity: 1, scale: 1 }}
//                 exit={{ opacity: 0, scale: 0.8, y: -30 }}
//                 whileHover={{ scale: 1.05, rotate: [0, -2, 2, 0] }}
//                 onClick={() => setIsOpen(true)}
//                 className="cursor-pointer"
//               >
//                 <div className="w-64 h-44 md:w-80 md:h-56 bg-gradient-card rounded-2xl shadow-glow border border-border flex flex-col items-center justify-center relative overflow-hidden">
//                   {/* Envelope flap */}
//                   <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-romantic opacity-20 rounded-t-2xl"
//                     style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }} />
//                   <span className="text-6xl md:text-7xl mb-2 relative z-10">💌</span>
//                   <p className="font-body text-sm text-muted-foreground relative z-10">
//                     Click to open
//                   </p>
//                 </div>
//               </motion.div>
//             ) : (
//               <motion.div
//                 key="letter"
//                 initial={{ opacity: 0, y: 30, scale: 0.9 }}
//                 animate={{ opacity: 1, y: 0, scale: 1 }}
//                 className="max-w-2xl w-full"
//               >
//                 <div className="bg-card rounded-3xl shadow-glow border border-border p-6 md:p-10 relative overflow-hidden">
//                   {/* Decorative corners */}
//                   <div className="absolute top-4 left-4 text-2xl opacity-30">🌹</div>
//                   <div className="absolute top-4 right-4 text-2xl opacity-30">🌹</div>
//                   <div className="absolute bottom-4 left-4 text-2xl opacity-30">💕</div>
//                   <div className="absolute bottom-4 right-4 text-2xl opacity-30">💕</div>

//                   <pre className="font-body text-sm md:text-base text-foreground/85 whitespace-pre-wrap leading-relaxed">
//                     {displayedText}
//                     {isTyping && (
//                       <motion.span
//                         animate={{ opacity: [1, 0] }}
//                         transition={{ duration: 0.5, repeat: Infinity }}
//                         className="text-primary"
//                       >
//                         |
//                       </motion.span>
//                     )}
//                   </pre>
//                 </div>
//               </motion.div>
//             )}
//           </AnimatePresence>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default LoveLetterSection;
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const letterText = `My Dearest Love,

Firstly i want to say sorry for yesterday's stuff I'm sorry.
I dont know ky bolu cos recently khub ky ky ani khub vichitra challa ahe sagla but still yeah yevdach sangaych ahe ki 
though mii khub vichitra jhalo ahe but mjh prem ajun hi tevdach ahe ajun hi koni pn tujh place nhi gheu sakat kadhich nhi mhnje kadhich nhi.
Ani ho mii sangto khub vela sodto nako hai ani te but mii nhi rahu sakat yaar but mii ky karu sang ani ho raaget mii khub ky ky bolto but tujhya 
sathi je prem ahe that's more something you can even think off.
Ani ky sangu ata im completely blank right now but yeah I always Love you a Lot bebbu ani mii bebbu nhi hai nhi ani te nhi mhtlis na maaren tula
kalla na ahees ani kaayam ch asnar kalla na.. 
One more time Love you so much 🫶💕 
Will you always be my Valentine? 

Forever Yours,
With All My Love ❤️`;

const LoveLetterSection = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    setDisplayedText("");
    setIsTyping(true);

    let index = 0;

    const interval = setInterval(() => {
      index++;

      setDisplayedText(letterText.slice(0, index));

      if (index >= letterText.length) {
        clearInterval(interval);
        setIsTyping(false);
      }
    }, 15); // smoother typing speed

    return () => clearInterval(interval);
  }, [isOpen]);

  return (
    <section className="py-20 md:py-32 bg-muted/30" id="letter">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
            A Love Letter For You 💌
          </h2>
          <p className="font-body text-muted-foreground text-lg">
            Click the envelope to read my heart
          </p>
        </motion.div>

        <div className="flex justify-center">
          <AnimatePresence mode="wait">
            {!isOpen ? (
              <motion.div
                key="envelope"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8, y: -30 }}
                whileHover={{ scale: 1.05, rotate: [0, -2, 2, 0] }}
                onClick={() => setIsOpen(true)}
                className="cursor-pointer"
              >
                <div className="w-64 h-44 md:w-80 md:h-56 bg-gradient-card rounded-2xl shadow-glow border border-border flex flex-col items-center justify-center relative overflow-hidden">
                  <div
                    className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-romantic opacity-20 rounded-t-2xl"
                    style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
                  />
                  <span className="text-6xl md:text-7xl mb-2 relative z-10">
                    💌
                  </span>
                  <p className="font-body text-sm text-muted-foreground relative z-10">
                    Click to open
                  </p>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="letter"
                layout
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: 0.4,
                  ease: "easeInOut",
                }}
                className="max-w-2xl w-full"
              >
                <motion.div
                  layout
                  className="bg-card rounded-3xl shadow-glow border border-border p-6 md:p-10 relative overflow-hidden"
                >
                  <div className="absolute top-4 left-4 text-2xl opacity-30">
                    🌹
                  </div>
                  <div className="absolute top-4 right-4 text-2xl opacity-30">
                    🌹
                  </div>
                  <div className="absolute bottom-4 left-4 text-2xl opacity-30">
                    💕
                  </div>
                  <div className="absolute bottom-4 right-4 text-2xl opacity-30">
                    💕
                  </div>

                  <pre className="font-body text-sm md:text-base text-foreground/85 whitespace-pre-wrap leading-relaxed">
                    {displayedText}
                    {isTyping && (
                      <motion.span
                        animate={{ opacity: [1, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity }}
                        className="text-primary"
                      >
                        |
                      </motion.span>
                    )}
                  </pre>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default LoveLetterSection;

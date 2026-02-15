// import { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";

// const photos = [
//   {
//     caption: "My Favorite Smile 😊",
//     height: "h-48 md:h-64",
//     image: "/galleryimg/favsmile.jpeg",
//   },
//   {
//     caption: "Our Best Memory ✨",
//     height: "h-56 md:h-72",
//     image: "/gallery/photo2.jpg",
//   },
//   {
//     caption: "Tease moment 😁",
//     height: "h-44 md:h-56",
//     image: "/gallery/photo3.jpg",
//   },
//   {
//     caption: "Adventures Together 🌍",
//     height: "h-52 md:h-68",
//     image: "/gallery/photo4.jpg",
//   },
//   {
//     caption: "Cozy Moments ☕",
//     height: "h-48 md:h-60",
//     image: "/gallery/photo5.jpg",
//   },
//   {
//     caption: "Dancing in the Rain 🌧️",
//     height: "h-56 md:h-64",
//     image: "/gallery/photo6.jpg",
//   },
//   {
//     caption: "Pure Happiness 💖",
//     height: "h-52 md:h-72",
//     image: "/gallery/photo8.jpg",
//   },
// ];

// const GallerySection = () => {
//   const [lightbox, setLightbox] = useState(null);

//   return (
//     <section className="py-20 md:py-32 bg-background" id="gallery">
//       <div className="container mx-auto px-4">

//         {/* Heading */}
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="text-center mb-16"
//         >
//           <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
//             Our Moments 🫶
//           </h2>
//           <p className="font-body text-muted-foreground text-lg">
//             Every picture tells our story
//           </p>
//         </motion.div>

//         {/* Masonry Grid */}
//         <div className="columns-2 md:columns-3 lg:columns-4 gap-4 max-w-6xl mx-auto">
//           {photos.map((photo, i) => (
//             <motion.div
//               key={i}
//               initial={{ opacity: 0, scale: 0.9 }}
//               whileInView={{ opacity: 1, scale: 1 }}
//               viewport={{ once: true }}
//               transition={{ delay: i * 0.05 }}
//               whileHover={{ scale: 1.03 }}
//               onClick={() => setLightbox(i)}
//               className="mb-4 break-inside-avoid cursor-pointer group"
//             >
//               <div
//                 className={`${photo.height} rounded-xl overflow-hidden relative shadow-soft border border-border`}
//               >
//                 {/* Image */}
//                 <img
//                   src={photo.image}
//                   alt={photo.caption}
//                   className="w-full h-full object-cover"
//                 />

//                 {/* Hover Overlay */}
//                 <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
//                   <span className="text-white text-sm font-body text-center px-3">
//                     {photo.caption}
//                   </span>
//                 </div>
//               </div>
//             </motion.div>
//           ))}
//         </div>

//         {/* Lightbox */}
//         <AnimatePresence>
//           {lightbox !== null && (
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4"
//               onClick={() => setLightbox(null)}
//             >
//               <motion.div
//                 initial={{ scale: 0.8 }}
//                 animate={{ scale: 1 }}
//                 exit={{ scale: 0.8 }}
//                 className="glass rounded-3xl p-6 max-w-xl w-full shadow-glow"
//                 onClick={(e) => e.stopPropagation()}
//               >
//                 {/* Large Image */}
//                 <img
//                   src={photos[lightbox].image}
//                   alt={photos[lightbox].caption}
//                   className="w-full h-64 md:h-96 object-cover rounded-xl mb-4"
//                 />

//                 <p className="text-center font-display text-xl text-foreground mb-2">
//                   {photos[lightbox].caption}
//                 </p>

//                 <button
//                   onClick={() => setLightbox(null)}
//                   className="block mx-auto mt-4 font-body text-sm text-muted-foreground hover:text-primary transition-colors"
//                 >
//                   Close ✕
//                 </button>
//               </motion.div>
//             </motion.div>
//           )}
//         </AnimatePresence>

//       </div>
//     </section>
//   );
// };

// export default GallerySection;
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const photos = [
  {
    caption: "My Favorite Smile 😊",
    height: "h-48 md:h-64",
    image: "/galleryimg/favsmile.jpeg",
  },
  {
    caption: "Our Best Memory ✨",
    height: "h-56 md:h-72",
    image: "/galleryimg/memory.jpeg",
  },
  {
    caption: "Tease moment 😁",
    height: "h-44 md:h-56",
    image: "/galleryimg/tease.jpeg",
  },
  {
    caption: "Adventures Together 🌍",
    height: "h-52 md:h-68",
    image: "/galleryimg/adventuretoget.jpeg",
  },
  {
    caption: "Cozy Moments ☕",
    height: "h-48 md:h-60",
    image: "/galleryimg/cosymoment.jpeg",
  },
  {
    caption: "Dancing in the Rain 🌧️",
    height: "h-56 md:h-64",
    image: "/galleryimg/danceinrain.jpeg",
  },
  {
    caption: "Pure Happiness 💖",
    height: "h-52 md:h-72",
    image: "/galleryimg/purehappiness.jpeg",
  },
];

const GallerySection = () => {
  const [lightbox, setLightbox] = useState(null);

  return (
    <section className="py-20 md:py-32 bg-background" id="gallery">
      <div className="container mx-auto px-4">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
            Our Moments 🫶
          </h2>
          <p className="font-body text-muted-foreground text-lg">
            Every picture tells our story
          </p>
        </motion.div>

        {/* Masonry Grid (TEXT ONLY) */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 max-w-6xl mx-auto">
          {photos.map((photo, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.03 }}
              onClick={() => setLightbox(i)}
              className="mb-4 break-inside-avoid cursor-pointer group"
            >
              <div
                className={`${photo.height} bg-muted rounded-xl overflow-hidden relative shadow-soft border border-border flex items-center justify-center p-4 text-center`}
              >
                <div>
                  <div className="text-4xl mb-3">📷</div>
                  <p className="font-body text-sm text-muted-foreground">
                    {photo.caption}
                  </p>
                </div>

                {/* Hover effect */}
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition duration-300" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox (REAL IMAGE SHOWN HERE) */}
        <AnimatePresence>
          {lightbox !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4"
              onClick={() => setLightbox(null)}
            >
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.8 }}
                className="glass rounded-3xl p-6 max-w-xl w-full shadow-glow"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={photos[lightbox].image}
                  alt={photos[lightbox].caption}
                  className="w-full h-64 md:h-96 object-cover rounded-xl mb-4"
                />

                <p className="text-center font-display text-xl text-foreground mb-2">
                  {photos[lightbox].caption}
                </p>

                <button
                  onClick={() => setLightbox(null)}
                  className="block mx-auto mt-4 font-body text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Close ✕
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};

export default GallerySection;

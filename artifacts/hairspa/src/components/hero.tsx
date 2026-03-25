import { motion } from "framer-motion";
import { Clock, MapPin } from "lucide-react";

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20">
      {/* Background Image & dark overlay (toujours sombre pour lisibilité du texte) */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1920&q=80"
          alt="Hair SPA Dakar Salon"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/60 to-black/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex flex-wrap justify-center items-center gap-4 px-4 py-2 rounded-full bg-black/40 backdrop-blur-md border border-white/20 text-white/80 text-xs sm:text-sm font-medium mb-8"
        >
          <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> Ouvert 10h-19h</span>
          <span className="hidden sm:block w-1 h-1 rounded-full bg-white/40" />
          <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" /> Sacré-Cœur 2, Dakar</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mb-6 font-display leading-tight"
        >
          <span className="block text-5xl sm:text-6xl md:text-8xl font-bold drop-shadow-lg" style={{ color: "#E8908A" }}>
            Hair
          </span>
          <span className="block text-5xl sm:text-6xl md:text-8xl font-bold drop-shadow-lg" style={{ color: "#E8908A" }}>
            Spa
          </span>
          <span className="block text-xl sm:text-2xl md:text-3xl font-bold tracking-[0.3em] uppercase drop-shadow-md mt-1" style={{ color: "#CC5127" }}>
            Dakar
          </span>
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-2xl sm:text-3xl md:text-4xl font-display italic text-white/90 mb-6 drop-shadow-lg"
        >
          Soins capillaires personnalisés à Dakar
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="max-w-2xl text-base sm:text-lg md:text-xl text-white/70 font-light mb-10 leading-relaxed"
        >
          Le centre de soins capillaires qui redonne vie à vos cheveux ! Pour tous types de cheveux africains et européens, profitez d'une expertise unique et de moments de détente absolue.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-5 w-full sm:w-auto"
        >
          <a
            href="#contact"
            className="px-8 py-4 rounded-xl bg-primary text-white font-semibold text-lg shadow-lg shadow-primary/40 hover:shadow-xl hover:shadow-primary/50 hover:-translate-y-1 transition-all duration-300 text-center"
          >
            Prendre RDV
          </a>
          <a
            href="#services"
            className="px-8 py-4 rounded-xl border-2 border-white/40 text-white font-semibold text-lg hover:bg-white/15 hover:-translate-y-1 transition-all duration-300 text-center backdrop-blur-sm"
          >
            Nos Services
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-white/50 text-xs uppercase tracking-widest font-medium">Découvrir</span>
        <div className="w-px h-16 bg-gradient-to-b from-white/40 to-transparent" />
      </motion.div>
    </section>
  );
}

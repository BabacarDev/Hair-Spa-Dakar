import { motion } from "framer-motion";
import { Clock, MapPin } from "lucide-react";

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20">
      {/* Background Image & Overlays */}
      <div className="absolute inset-0 z-0">
        {/* landing page hero elegant woman with beautiful hair */}
        <img
          src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1920&q=80"
          alt="Hair SPA Dakar Salon"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex flex-wrap justify-center items-center gap-4 px-4 py-2 rounded-full bg-black/40 backdrop-blur-md border border-accent/30 text-accent text-xs sm:text-sm font-medium mb-8"
        >
          <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> Ouvert 10h-19h</span>
          <span className="hidden sm:block w-1 h-1 rounded-full bg-accent/50" />
          <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" /> Sacré-Cœur 2, Dakar</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl sm:text-6xl md:text-8xl font-bold text-white mb-6 drop-shadow-2xl"
        >
          Hair <span className="text-gradient-gold">SPA</span> Dakar
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-2xl sm:text-3xl md:text-4xl font-display italic text-foreground/90 mb-6 drop-shadow-lg"
        >
          Soins capillaires personnalisés à Dakar
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="max-w-2xl text-base sm:text-lg md:text-xl text-muted-foreground font-light mb-10 leading-relaxed"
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
            className="px-8 py-4 rounded-xl bg-primary text-primary-foreground font-semibold text-lg shadow-[0_0_20px_rgba(255,140,0,0.3)] hover:shadow-[0_0_30px_rgba(255,140,0,0.5)] hover:-translate-y-1 transition-all duration-300 text-center"
          >
            Prendre RDV
          </a>
          <a
            href="#services"
            className="px-8 py-4 rounded-xl border-2 border-accent text-accent font-semibold text-lg hover:bg-accent hover:text-accent-foreground hover:-translate-y-1 transition-all duration-300 text-center"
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
        <span className="text-muted-foreground text-xs uppercase tracking-widest font-medium">Découvrir</span>
        <div className="w-px h-16 bg-gradient-to-b from-accent to-transparent" />
      </motion.div>
    </section>
  );
}

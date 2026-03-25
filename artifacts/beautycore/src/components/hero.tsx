import { motion } from "framer-motion";

export function Hero() {
  return (
    <section id="accueil" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        {/* landing page hero scenic spa massage */}
        <img
          src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1920&q=80"
          alt="Spa relaxant à Dakar"
          className="w-full h-full object-cover"
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/50 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl mx-auto space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white/90 text-sm font-medium mb-4">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Ouvert aujourd'hui jusqu'à 20h
          </div>
          
          <h1 className="text-5xl md:text-7xl font-display font-bold text-white drop-shadow-lg leading-tight">
            Beauty'Core
          </h1>
          
          <p className="text-2xl md:text-3xl font-display text-primary/90 italic drop-shadow-md">
            Massage & Bien-être à Dakar
          </p>
          
          <p className="text-lg md:text-xl text-gray-200 font-light max-w-2xl mx-auto">
            Détente absolue au cœur de Dakar. Offrez-vous une parenthèse de douceur et de relaxation dans un cadre luxueux et apaisant.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
            <a
              href="#contact"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-primary text-white font-semibold text-lg shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-1 transition-all duration-300"
            >
              Prendre RDV
            </a>
            <a
              href="#services"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/10 backdrop-blur-md border border-white/30 text-white font-semibold text-lg hover:bg-white/20 hover:-translate-y-1 transition-all duration-300"
            >
              Découvrir nos services
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

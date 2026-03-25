import { motion } from "framer-motion";

export function Gallery() {
  const images = [
    { src: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=600&q=80", alt: "Salon Interior" },
    { src: "https://images.unsplash.com/photo-1526045612212-70caf35c14df?w=600&q=80", alt: "Hair treatment" },
    { src: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80", alt: "Healthy hair" },
    { src: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&q=80", alt: "Hair care products" },
    { src: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=600&q=80", alt: "Client smiling" },
    { src: "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=600&q=80", alt: "Hair styling" },
  ];

  return (
    <section id="gallery" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h3 className="text-accent font-medium uppercase tracking-widest text-sm mb-3">Immersion</h3>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-white mb-4">Notre Galerie</h2>
            <p className="text-muted-foreground text-lg">
              Découvrez l'univers élégant de Hair SPA Dakar. Un cadre luxueux pensé pour votre détente et la beauté de vos cheveux.
            </p>
          </div>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 px-6 py-3 rounded-full border border-border text-foreground hover:border-accent hover:text-accent transition-colors duration-300"
          >
            Suivez-nous sur Instagram
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {images.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className={`relative overflow-hidden rounded-2xl group ${
                index === 0 || index === 3 ? "col-span-2 md:col-span-1" : ""
              } aspect-square md:aspect-[4/5]`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute inset-0 border-2 border-accent/0 group-hover:border-accent/50 rounded-2xl transition-colors duration-300 z-10" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

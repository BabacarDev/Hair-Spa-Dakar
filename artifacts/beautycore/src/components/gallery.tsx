import { motion } from "framer-motion";

const images = [
  {
    url: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=600&q=80",
    className: "col-span-1 row-span-2",
  },
  {
    url: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600&q=80",
    className: "col-span-1 row-span-1",
  },
  {
    url: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=600&q=80",
    className: "col-span-1 row-span-1",
  },
  {
    url: "https://images.unsplash.com/photo-1560750588-73207b1ef5b8?w=600&q=80",
    className: "col-span-1 row-span-1",
  },
  {
    url: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80",
    className: "col-span-1 row-span-2",
  },
  {
    url: "https://images.unsplash.com/photo-1629197520317-9dd6f7d0fd99?w=600&q=80",
    className: "col-span-1 row-span-1",
  }
];

export function Gallery() {
  return (
    <section id="galerie" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-primary font-semibold tracking-wider uppercase mb-2">IMMERSION</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-foreground">
              Notre Espace de <span className="text-accent italic">Quiétude</span>
            </h3>
          </div>
          <p className="text-muted-foreground md:text-right max-w-sm">
            Un lieu pensé et aménagé pour stimuler tous vos sens et inviter à la sérénité totale.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 auto-rows-[200px]">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative rounded-2xl overflow-hidden group ${img.className}`}
            >
              {/* gallery image of spa interior */}
              <img
                src={img.url}
                alt={`Spa intérieur ${i + 1}`}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Fatou Diallo",
    avatar: "https://i.pravatar.cc/150?img=5",
    text: "Une expérience absolument divine! Le massage suédois m'a totalement détachée du stress quotidien. Je reviendrai sans hésiter."
  },
  {
    name: "Amadou Ndiaye",
    avatar: "https://i.pravatar.cc/150?img=12",
    text: "Service exceptionnel et personnel très professionnel. L'ambiance est relaxante dès l'entrée. Je recommande vivement!"
  },
  {
    name: "Mariama Sow",
    avatar: "https://i.pravatar.cc/150?img=25",
    text: "Le soin du visage était parfait. Ma peau n'a jamais été aussi lumineuse. Beauty'Core est mon coin de paradis à Dakar!"
  },
  {
    name: "Ibrahima Fall",
    avatar: "https://i.pravatar.cc/150?img=33",
    text: "Le hammam traditionnel était une révélation. Prix très raisonnables pour une qualité premium. Merci Beauty'Core!"
  }
];

export function Testimonials() {
  return (
    <section id="temoignages" className="py-24 bg-background relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-primary font-semibold tracking-wider uppercase mb-2">ILS NOUS FONT CONFIANCE</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-foreground">
            Avis de nos Clients
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-card p-8 rounded-2xl shadow-sm border border-border/50 hover:shadow-md transition-shadow"
            >
              <div className="flex gap-1 mb-6 text-accent">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <p className="text-lg text-foreground italic mb-8 font-display leading-relaxed">
                "{t.text}"
              </p>
              <div className="flex items-center gap-4 mt-auto">
                <img 
                  src={t.avatar} 
                  alt={t.name}
                  className="w-14 h-14 rounded-full object-cover ring-2 ring-primary/20"
                />
                <div>
                  <h4 className="font-bold text-foreground">{t.name}</h4>
                  <p className="text-sm text-muted-foreground">Client Vérifié</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

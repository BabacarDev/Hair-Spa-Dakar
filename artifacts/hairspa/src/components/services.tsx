import { motion } from "framer-motion";
import { Droplets, ClipboardList, Home, Scissors, Sparkles, BookOpen } from "lucide-react";

export function Services() {
  const services = [
    {
      icon: <Droplets className="w-8 h-8 text-primary" />,
      title: "Soins Profonds",
      description: "Hydratation et nutrition intense pour réparer les cheveux abîmés, secs ou cassants.",
      duration: "90 min",
      price: "À partir de 15,000 FCFA",
    },
    {
      icon: <ClipboardList className="w-8 h-8 text-primary" />,
      title: "Routines Personnalisées",
      description: "Routines sur mesure élaborées par nos experts pour favoriser la pousse, la longueur et le volume.",
      duration: "60 min",
      price: "À partir de 12,000 FCFA",
    },
    {
      icon: <Home className="w-8 h-8 text-primary" />,
      title: "Entretien Maison",
      description: "Conseils pratiques et recommandations de kits pour entretenir la santé de vos cheveux chez vous.",
      duration: "45 min",
      price: "À partir de 8,000 FCFA",
    },
    {
      icon: <Scissors className="w-8 h-8 text-primary" />,
      title: "Coiffures Texturées",
      description: "Coiffures protectrices et élégantes adaptées à votre texture naturelle et votre personnalité.",
      duration: "120 min",
      price: "À partir de 20,000 FCFA",
    },
    {
      icon: <Sparkles className="w-8 h-8 text-primary" />,
      title: "Soins Volume & Pousse",
      description: "Stimulation ciblée du cuir chevelu avec des huiles précieuses pour une pousse optimale.",
      duration: "75 min",
      price: "À partir de 18,000 FCFA",
    },
    {
      icon: <BookOpen className="w-8 h-8 text-primary" />,
      title: "Consultation Capillaire",
      description: "Bilan capillaire complet avec nos spécialistes et éducation aux bons gestes d'entretien.",
      duration: "30 min",
      price: "5,000 FCFA",
    },
  ];

  return (
    <section id="services" className="py-24 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-medium uppercase tracking-widest text-sm mb-3"
          >
            Expertise & Bien-être
          </motion.h3>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-display font-bold text-foreground mb-6"
          >
            Nos Services Capillaires
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground text-lg"
          >
            Des soins d'exception conçus pour sublimer et redonner vie à toutes les textures de cheveux.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="bg-card rounded-2xl p-8 border border-border hover:border-accent transition-all duration-300 rose-glow-hover group flex flex-col h-full shadow-sm"
            >
              <div className="w-16 h-16 rounded-2xl bg-secondary/60 border border-border flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">{service.title}</h3>
              <p className="text-muted-foreground mb-6 flex-grow">{service.description}</p>

              <div className="space-y-4 mt-auto pt-6 border-t border-border/50">
                <div className="flex justify-between items-center text-sm font-medium">
                  <span className="text-muted-foreground">Durée</span>
                  <span className="text-foreground">{service.duration}</span>
                </div>
                <div className="flex justify-between items-center text-sm font-medium">
                  <span className="text-muted-foreground">Prix</span>
                  <span className="text-primary font-semibold">{service.price}</span>
                </div>
                <a
                  href="#contact"
                  className="block w-full text-center py-3 mt-4 rounded-xl bg-primary/10 text-primary font-semibold border border-primary/25 hover:bg-primary hover:text-white transition-colors duration-300"
                >
                  Réserver ce soin
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

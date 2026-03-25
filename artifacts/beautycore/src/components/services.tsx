import { motion } from "framer-motion";
import { Clock } from "lucide-react";

const services = [
  {
    icon: "💆",
    title: "Massage Suédois",
    description: "Relaxation profonde du corps, relâchement des tensions musculaires et amélioration de la circulation.",
    duration: "60 min",
    price: "25,000 FCFA"
  },
  {
    icon: "🧖",
    title: "Hammam Traditionnel",
    description: "Purification du corps et de l'âme, gommage au savon noir et enveloppement relaxant.",
    duration: "45 min",
    price: "20,000 FCFA"
  },
  {
    icon: "✨",
    title: "Soins du Visage",
    description: "Rituel éclat et hydratation profonde adapté à votre type de peau pour un teint lumineux.",
    duration: "50 min",
    price: "22,000 FCFA"
  },
  {
    icon: "💅",
    title: "Pédicure Luxe",
    description: "Soin complet des pieds incluant gommage, massage et mise en beauté de l'ongle.",
    duration: "40 min",
    price: "15,000 FCFA"
  },
  {
    icon: "🌡️",
    title: "Sauna Détox",
    description: "Élimination des toxines et détente musculaire par la chaleur sèche pour un bien-être total.",
    duration: "30 min",
    price: "12,000 FCFA"
  },
  {
    icon: "🌸",
    title: "Modelage Relaxant",
    description: "Détente du corps entier avec des huiles essentielles chaudes aux senteurs apaisantes.",
    duration: "75 min",
    price: "35,000 FCFA"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export function Services() {
  return (
    <section id="services" className="py-24 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-primary font-semibold tracking-wider uppercase mb-2">LA CARTE DES SOINS</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-foreground">
            Nos Services Signatures
          </h3>
          <p className="mt-4 text-muted-foreground text-lg">
            Découvrez nos rituels conçus pour vous procurer une relaxation absolue.
          </p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, i) => (
            <motion.div 
              key={i} 
              variants={itemVariants}
              className="bg-background rounded-2xl p-8 shadow-sm border border-border/50 hover:shadow-xl hover:border-primary/30 hover:-translate-y-1 transition-all duration-300 group flex flex-col h-full"
            >
              <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center text-3xl mb-6 group-hover:scale-110 group-hover:bg-primary/20 transition-transform duration-300">
                {service.icon}
              </div>
              <h4 className="text-2xl font-display font-bold text-foreground mb-3">
                {service.title}
              </h4>
              <p className="text-muted-foreground mb-6 flex-grow">
                {service.description}
              </p>
              
              <div className="pt-6 border-t border-border flex items-center justify-between mt-auto">
                <div>
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground mb-1">
                    <Clock className="w-4 h-4" />
                    <span>{service.duration}</span>
                  </div>
                  <div className="font-semibold text-primary text-lg">
                    {service.price}
                  </div>
                </div>
                <a 
                  href="#contact"
                  className="px-5 py-2.5 rounded-xl bg-secondary text-primary font-medium group-hover:bg-primary group-hover:text-white transition-colors duration-300"
                >
                  Réserver
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

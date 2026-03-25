import { motion } from "framer-motion";
import { Star, Users, Award } from "lucide-react";

export function About() {
  const stats = [
    { icon: <Star className="w-6 h-6 text-accent" />, value: "76%", label: "Clients satisfaits" },
    { icon: <Users className="w-6 h-6 text-accent" />, value: "500+", label: "Clientes fidèles" },
    { icon: <Award className="w-6 h-6 text-accent" />, value: "5+", label: "Années d'expertise" },
  ];

  return (
    <section id="about" className="py-24 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute -inset-4 rounded-3xl border border-accent/20 bg-accent/5 -z-10 translate-x-4 translate-y-4" />
            {/* about section elegant salon interior or healthy hair */}
            <img
              src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80"
              alt="Hair SPA Dakar Intérieur"
              className="w-full h-auto rounded-2xl shadow-2xl gold-glow border border-border/50 object-cover aspect-[4/5]"
            />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-accent font-medium uppercase tracking-widest text-sm mb-3">Notre Histoire</h3>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-6 relative inline-block">
              À Propos de Hair SPA Dakar
              <div className="absolute -bottom-2 left-0 w-1/3 h-1 bg-gradient-to-r from-accent to-transparent" />
            </h2>
            
            <div className="space-y-6 text-muted-foreground leading-relaxed mt-8">
              <p>
                Situé au cœur de <strong className="text-foreground">Sacré-Cœur 2, Dakar</strong>, Hair SPA Dakar est votre destination privilégiée pour des soins capillaires d'exception. Notre mission est simple : redonner vie, éclat et vitalité à vos cheveux, qu'ils soient africains ou européens.
              </p>
              <p>
                Nos experts capillaires vous accompagnent avec des routines personnalisées pour la pousse, la longueur et le volume. Chaque texture est unique, et nos soins sont rigoureusement sélectionnés pour répondre aux besoins spécifiques de votre cuir chevelu et de vos longueurs.
              </p>
              <p>
                Rejoignez notre communauté grandissante qui nous recommande. Offrez-vous une pause bien-être où la beauté de vos cheveux est notre seule priorité.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12">
              {stats.map((stat, idx) => (
                <div key={idx} className="p-5 rounded-2xl bg-card border border-border/50 hover:border-accent/50 transition-colors gold-glow-hover flex flex-col items-center sm:items-start text-center sm:text-left">
                  <div className="p-3 rounded-full bg-background border border-accent/20 mb-4">
                    {stat.icon}
                  </div>
                  <h4 className="text-2xl font-bold text-foreground mb-1">{stat.value}</h4>
                  <p className="text-sm text-muted-foreground font-medium">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

import { motion } from "framer-motion";

const stats = [
  { value: "5+", label: "Ans d'expérience" },
  { value: "2000+", label: "Clients satisfaits" },
  { value: "15+", label: "Soins disponibles" },
];

export function About() {
  return (
    <section id="a-propos" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-tr from-primary/20 to-transparent rounded-3xl blur-2xl" />
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              {/* about section spa massage therapy */}
              <img
                src="https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=800&q=80"
                alt="Massage Therapy"
                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -right-6 bg-card p-6 rounded-2xl shadow-xl border border-border/50">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                  <span className="text-2xl">✨</span>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground font-medium">Expertise</p>
                  <p className="text-foreground font-bold font-display">Certifiée</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-primary font-semibold tracking-wider uppercase mb-2">NOTRE HISTOIRE</h2>
              <h3 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-6">
                L'art du bien-être <br />
                <span className="text-accent italic">au cœur de Dakar</span>
              </h3>
              <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
                <p>
                  Fondé avec la passion d'offrir une véritable échappatoire au stress de la vie urbaine, Beauty'Core est devenu la référence du massage haut de gamme à Dakar.
                </p>
                <p>
                  Notre mission est simple : raviver votre énergie vitale et harmoniser votre corps et votre esprit grâce à des techniques ancestrales et modernes, prodiguées par des mains expertes.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-border">
              {stats.map((stat, i) => (
                <div key={i} className="text-center sm:text-left">
                  <p className="text-3xl md:text-4xl font-display font-bold text-primary mb-1">
                    {stat.value}
                  </p>
                  <p className="text-sm font-medium text-foreground">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

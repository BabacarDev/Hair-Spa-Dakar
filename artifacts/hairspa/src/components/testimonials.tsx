import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

export function Testimonials() {
  const testimonials = [
    {
      name: "Aïssatou Diop",
      img: "10",
      quote: "Hair SPA Dakar a transformé mes cheveux! Mes boucles sont maintenant définies, hydratées et en pleine santé. Je ne peux plus m'en passer!",
    },
    {
      name: "Rokhaya Mbaye",
      img: "20",
      quote: "La consultation capillaire était très instructive. J'ai enfin compris ma routine idéale. Mes cheveux poussent à vue d'œil depuis 3 mois!",
    },
    {
      name: "Fatima Coulibaly",
      img: "45",
      quote: "Service impeccable et ambiance chaleureuse. Les soins profonds ont sauvé mes cheveux colorés. Je recommande à 100%!",
    },
    {
      name: "Ndéye Sarr",
      img: "52",
      quote: "La routine personnalisée a complètement changé la texture de mes cheveux. L'équipe est professionnelle et à l'écoute. Merci Hair SPA!",
    },
  ];

  return (
    <section id="testimonials" className="py-24 bg-background relative overflow-hidden">
      {/* Decorative background blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/8 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            <Star className="w-4 h-4 fill-primary" />
            76% de nos clientes nous recommandent
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-foreground mb-6">Avis de nos Clientes</h2>
          <p className="text-muted-foreground text-lg">
            Découvrez ce que nos clientes disent de leur expérience chez Hair SPA Dakar.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-card p-8 rounded-2xl border border-border/50 relative group hover:border-accent/50 transition-colors"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-accent/10 group-hover:text-accent/20 transition-colors" />
              
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-primary fill-primary" />
                ))}
              </div>
              
              <p className="text-muted-foreground text-sm italic mb-8 relative z-10 leading-relaxed min-h-[100px]">
                "{testimonial.quote}"
              </p>
              
              <div className="flex items-center gap-4 mt-auto">
                <img
                  src={`https://i.pravatar.cc/60?img=${testimonial.img}`}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full border-2 border-border object-cover"
                />
                <div>
                  <h4 className="text-foreground font-semibold text-sm">{testimonial.name}</h4>
                  <p className="text-xs text-primary">Cliente fidèle</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

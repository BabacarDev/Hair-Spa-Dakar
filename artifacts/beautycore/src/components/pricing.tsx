import { motion } from "framer-motion";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Découverte",
    price: "20,000",
    description: "L'essentiel pour s'évader du quotidien.",
    features: [
      "1 soin au choix (45 min)",
      "Consultation bien-être",
      "Accès aux vestiaires",
      "Serviettes fournies"
    ],
    popular: false,
  },
  {
    name: "Bien-être",
    price: "55,000",
    description: "Le rituel parfait pour une relaxation profonde.",
    features: [
      "3 soins au choix",
      "Consultation bien-être",
      "Tisane détox offerte",
      "Accès prioritaire",
      "Serviettes & peignoir"
    ],
    popular: true,
  },
  {
    name: "Prestige",
    price: "95,000",
    description: "L'expérience luxueuse ultime de la tête aux pieds.",
    features: [
      "5 soins premium",
      "Consultation personnalisée",
      "Tisane et collations",
      "Accès hammam & sauna",
      "Kit de produits offert"
    ],
    popular: false,
  }
];

export function Pricing() {
  return (
    <section id="tarifs" className="py-24 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-primary font-semibold tracking-wider uppercase mb-2">FORFAITS</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-foreground">
            Nos Tarifs
          </h3>
          <p className="mt-4 text-muted-foreground text-lg">
            Choisissez l'expérience qui correspond à vos envies de détente.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 items-center">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className={`relative bg-background rounded-3xl p-8 border ${
                plan.popular 
                  ? "border-accent shadow-2xl shadow-accent/10 md:scale-105 z-10" 
                  : "border-border/50 shadow-lg shadow-black/5"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-white px-4 py-1.5 rounded-full text-sm font-bold tracking-wide uppercase shadow-md">
                  Populaire
                </div>
              )}
              
              <div className="text-center mb-8">
                <h4 className="text-2xl font-display font-bold text-foreground mb-2">{plan.name}</h4>
                <p className="text-muted-foreground text-sm h-10">{plan.description}</p>
                <div className="mt-6 flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                  <span className="text-muted-foreground font-medium">FCFA</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className={`mt-0.5 rounded-full p-1 ${plan.popular ? 'bg-accent/20 text-accent' : 'bg-primary/10 text-primary'}`}>
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`block w-full text-center py-3.5 rounded-xl font-semibold transition-all duration-300 ${
                  plan.popular
                    ? "bg-accent text-white shadow-lg shadow-accent/25 hover:shadow-xl hover:shadow-accent/40"
                    : "bg-secondary text-foreground hover:bg-primary hover:text-white"
                }`}
              >
                Choisir ce forfait
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

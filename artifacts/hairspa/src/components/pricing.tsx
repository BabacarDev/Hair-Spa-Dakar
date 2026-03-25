import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export function Pricing() {
  const tableData = [
    { service: "Consultation capillaire", duration: "30 min", price: "5,000 FCFA" },
    { service: "Entretien maison (conseils)", duration: "45 min", price: "8,000 - 12,000 FCFA" },
    { service: "Routines personnalisées", duration: "60 min", price: "12,000 - 18,000 FCFA" },
    { service: "Soins profonds", duration: "90 min", price: "15,000 - 25,000 FCFA" },
    { service: "Soins volume & pousse", duration: "75 min", price: "18,000 - 25,000 FCFA" },
    { service: "Coiffures texturées", duration: "120 min", price: "20,000 - 35,000 FCFA" },
    { service: "Soin complet signature", duration: "2h+", price: "25,000 - 40,000 FCFA" },
  ];

  const packages = [
    {
      name: "Starter",
      price: "5,000",
      description: "L'essentiel pour comprendre vos cheveux.",
      features: ["Bilan capillaire", "Détermination porosité", "Conseils produits basiques"],
      highlight: false
    },
    {
      name: "Essentiel",
      price: "25,000",
      description: "Une cure de vitalité en un rendez-vous.",
      features: ["Consultation incluse", "Soin profond adapté", "Massage crânien (15min)", "Séchage & coiffage"],
      highlight: true
    },
    {
      name: "Premium",
      price: "45,000",
      description: "Le summum du soin avec suivi complet.",
      features: ["Soin complet signature", "Kit d'entretien offert", "Création de routine", "Suivi sur 1 mois"],
      highlight: false
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h3 className="text-accent font-medium uppercase tracking-widest text-sm mb-3">Transparence</h3>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white mb-6">Nos Tarifs</h2>
          <p className="text-muted-foreground">
            Des tarifs clairs et justes. Les prix exacts peuvent varier selon la longueur et la densité de vos cheveux.
          </p>
        </div>

        {/* Pricing Table */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto bg-card rounded-2xl border border-border/50 overflow-hidden mb-20 shadow-xl"
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-background/50 border-b border-border">
                  <th className="py-5 px-6 font-semibold text-foreground">Service</th>
                  <th className="py-5 px-6 font-semibold text-foreground text-center">Durée</th>
                  <th className="py-5 px-6 font-semibold text-accent text-right">Prix</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/30">
                {tableData.map((row, idx) => (
                  <tr key={idx} className="hover:bg-muted/20 transition-colors">
                    <td className="py-4 px-6 text-foreground/90 font-medium">{row.service}</td>
                    <td className="py-4 px-6 text-muted-foreground text-center">{row.duration}</td>
                    <td className="py-4 px-6 text-accent font-semibold text-right">{row.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-4 text-center text-sm text-muted-foreground bg-background/30 border-t border-border">
            * Les prix peuvent varier selon la longueur et la densité des cheveux. Un devis précis est fourni lors de la consultation.
          </div>
        </motion.div>

        {/* Packages */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {packages.map((pkg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className={`relative rounded-2xl p-8 flex flex-col ${
                pkg.highlight 
                  ? "bg-gradient-to-b from-card to-background border-2 border-accent shadow-[0_0_30px_rgba(218,165,32,0.15)] transform md:-translate-y-4" 
                  : "bg-card border border-border"
              }`}
            >
              {pkg.highlight && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-4 py-1 bg-accent text-accent-foreground text-xs font-bold uppercase tracking-widest rounded-full">
                  Populaire
                </div>
              )}
              
              <h4 className="text-xl font-bold text-foreground mb-2">{pkg.name}</h4>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-3xl font-display font-bold text-accent">{pkg.price}</span>
                <span className="text-muted-foreground text-sm font-medium">FCFA</span>
              </div>
              <p className="text-muted-foreground text-sm mb-8">{pkg.description}</p>
              
              <ul className="space-y-4 mb-8 flex-grow">
                {pkg.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                    <span className="text-foreground/90 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <a
                href="#contact"
                className={`w-full py-3 rounded-xl text-center font-semibold transition-all duration-300 ${
                  pkg.highlight
                    ? "bg-primary text-primary-foreground hover:bg-primary/90"
                    : "bg-muted text-foreground hover:bg-accent hover:text-accent-foreground"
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

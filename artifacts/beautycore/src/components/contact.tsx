import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Demande envoyée avec succès",
        description: "Nous vous recontacterons très prochainement pour confirmer votre rendez-vous.",
      });
      (e.target as HTMLFormElement).reset();
    }, 1000);
  };

  return (
    <section id="contact" className="py-24 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-primary font-semibold tracking-wider uppercase mb-2">RÉSERVATION</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-foreground">
            Prendre Rendez-vous
          </h3>
          <p className="mt-4 text-muted-foreground text-lg">
            Planifiez votre moment d'évasion. Nous sommes là pour répondre à vos besoins.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-background p-8 md:p-10 rounded-3xl shadow-xl border border-border/50"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Prénom & Nom</label>
                  <input required type="text" className="w-full px-4 py-3 rounded-xl bg-card border-2 border-border focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none" placeholder="Ex: Fatou Ndiaye" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Téléphone</label>
                  <input required type="tel" className="w-full px-4 py-3 rounded-xl bg-card border-2 border-border focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none" placeholder="+221 77 XXX XX XX" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Email</label>
                <input required type="email" className="w-full px-4 py-3 rounded-xl bg-card border-2 border-border focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none" placeholder="votre@email.com" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Service souhaité</label>
                  <select required className="w-full px-4 py-3 rounded-xl bg-card border-2 border-border focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none text-foreground appearance-none">
                    <option value="">Sélectionnez un service</option>
                    <option value="suedois">Massage Suédois</option>
                    <option value="hammam">Hammam Traditionnel</option>
                    <option value="visage">Soins du Visage</option>
                    <option value="pedicure">Pédicure Luxe</option>
                    <option value="sauna">Sauna Détox</option>
                    <option value="modelage">Modelage Relaxant</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Date souhaitée</label>
                  <input required type="date" className="w-full px-4 py-3 rounded-xl bg-card border-2 border-border focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Message (Optionnel)</label>
                <textarea rows={4} className="w-full px-4 py-3 rounded-xl bg-card border-2 border-border focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none resize-none" placeholder="Précisez vos besoins particuliers..."></textarea>
              </div>

              <button
                disabled={isSubmitting}
                type="submit"
                className="w-full py-4 rounded-xl bg-primary text-white font-bold shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-300"
              >
                {isSubmitting ? "Envoi en cours..." : "Envoyer ma demande"}
              </button>
            </form>
          </motion.div>

          {/* Info & Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col h-full"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-10">
              <div className="flex gap-4">
                <div className="w-12 h-12 shrink-0 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h5 className="font-bold text-foreground mb-1">Adresse</h5>
                  <p className="text-muted-foreground">Rue 10, Cité Almadies<br/>Dakar, Sénégal</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-12 h-12 shrink-0 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h5 className="font-bold text-foreground mb-1">Téléphone</h5>
                  <p className="text-muted-foreground">+221 77 123 45 67</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 shrink-0 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h5 className="font-bold text-foreground mb-1">Email</h5>
                  <p className="text-muted-foreground">contact@beautycore.sn</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 shrink-0 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h5 className="font-bold text-foreground mb-1">Horaires</h5>
                  <p className="text-muted-foreground">Lun-Sam : 9h - 20h<br/>Dimanche : 10h - 18h</p>
                </div>
              </div>
            </div>

            <div className="flex-grow rounded-3xl overflow-hidden shadow-lg border border-border/50 h-64 lg:h-auto min-h-[300px]">
              <iframe 
                src="https://maps.google.com/maps?q=Almadies,Dakar,Senegal&t=&z=15&ie=UTF8&iwloc=&output=embed" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              ></iframe>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

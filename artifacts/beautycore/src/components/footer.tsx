import { Clover, Instagram, Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-foreground pt-16 pb-8 border-t-4 border-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <a href="#accueil" className="flex items-center gap-2 mb-6">
              <Clover className="w-8 h-8 text-primary" />
              <span className="text-3xl font-display font-bold text-white">
                Beauty'Core
              </span>
            </a>
            <p className="text-white/70 max-w-sm leading-relaxed mb-6">
              Votre sanctuaire de bien-être à Dakar. Laissez-vous transporter par nos rituels de soins exclusifs dans un cadre luxueux.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Liens Rapides</h4>
            <ul className="space-y-3">
              {['Accueil', 'À propos', 'Services', 'Galerie', 'Tarifs'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase().replace(' ', '-')}`} className="text-white/70 hover:text-primary transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Légal</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-white/70 hover:text-primary transition-colors">Mentions légales</a>
              </li>
              <li>
                <a href="#" className="text-white/70 hover:text-primary transition-colors">Politique de confidentialité</a>
              </li>
              <li>
                <a href="#" className="text-white/70 hover:text-primary transition-colors">CGV</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 text-center text-white/50 text-sm">
          <p>© {new Date().getFullYear()} Beauty'Core - Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}

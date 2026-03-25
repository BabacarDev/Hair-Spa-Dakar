import logoUrl from "/logo-hairspa.png";

export function Footer() {
  return (
    <footer className="bg-foreground border-t border-border/20 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">

          <div className="space-y-4">
            <a href="#home" className="inline-flex items-center mb-4">
              <img
                src={logoUrl}
                alt="Hair SPA Dakar"
                className="h-14 w-auto object-contain brightness-0 invert"
              />
            </a>
            <p className="text-white/60 text-sm leading-relaxed max-w-sm">
              Le centre de soins capillaires qui redonne vie à vos cheveux ! Expertise, produits de qualité et savoir-faire pour sublimer toutes les textures à Dakar.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 font-display">Liens Rapides</h4>
            <ul className="space-y-3 text-sm text-white/60">
              <li><a href="#about" className="hover:text-white transition-colors">Notre Histoire</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Nos Services</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Tarifs & Forfaits</a></li>
              <li><a href="#gallery" className="hover:text-white transition-colors">Galerie</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Prendre RDV</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 font-display">Nous Trouver</h4>
            <ul className="space-y-3 text-sm text-white/60">
              <li>Sacré-Cœur 2, Dakar</li>
              <li>Sénégal</li>
              <li className="pt-2">
                <a href="tel:+221778582196" className="text-accent hover:text-white transition-colors">+221 77 858 21 96</a>
              </li>
              <li>
                <a href="mailto:contacthairspadakar@gmail.com" className="hover:text-white transition-colors break-all">
                  contacthairspadakar@gmail.com
                </a>
              </li>
              <li className="pt-1 text-white/50">Lun - Sam : 10h00 - 19h00</li>
            </ul>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/40">
          <p>© {new Date().getFullYear()} Hair SPA Dakar · Sacré-Cœur 2, Dakar. Tous droits réservés.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white/70 transition-colors">Mentions Légales</a>
            <a href="#" className="hover:text-white/70 transition-colors">Politique de Confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

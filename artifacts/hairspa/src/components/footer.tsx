import { Scissors } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-border/30 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          <div className="space-y-4">
            <a href="#home" className="flex items-center gap-2 group mb-4">
              <Scissors className="w-6 h-6 text-accent transform group-hover:-rotate-12 transition-transform" />
              <span className="font-display font-bold text-2xl tracking-wide text-gradient-gold">
                Hair SPA Dakar
              </span>
            </a>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-sm">
              Le centre de soins capillaires qui redonne vie à vos cheveux ! Expertise, produits de qualité et savoir-faire pour sublimer toutes les textures à Dakar.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 font-display">Liens Rapides</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><a href="#about" className="hover:text-accent transition-colors">Notre Histoire</a></li>
              <li><a href="#services" className="hover:text-accent transition-colors">Nos Services</a></li>
              <li><a href="#pricing" className="hover:text-accent transition-colors">Tarifs & Forfaits</a></li>
              <li><a href="#gallery" className="hover:text-accent transition-colors">Galerie</a></li>
              <li><a href="#contact" className="hover:text-accent transition-colors">Prendre RDV</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 font-display">Nous Trouver</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>Sacré-Cœur 2, Dakar</li>
              <li>Sénégal</li>
              <li className="pt-2"><a href="tel:+221778582196" className="text-accent hover:underline">+221 77 858 21 96</a></li>
              <li><a href="mailto:contacthairspadakar@gmail.com" className="hover:text-accent transition-colors">contacthairspadakar@gmail.com</a></li>
            </ul>
          </div>

        </div>

        <div className="border-t border-border/30 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground/60">
          <p>© {new Date().getFullYear()} Hair SPA Dakar. Tous droits réservés.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-accent transition-colors">Mentions Légales</a>
            <a href="#" className="hover:text-accent transition-colors">Politique de Confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

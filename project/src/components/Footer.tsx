import { Phone, MapPin, Instagram, Facebook } from 'lucide-react';

export default function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-silver/10 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <button
              onClick={scrollToTop}
              className="mb-4 transition-opacity hover:opacity-80 focus:outline-none"
              aria-label="Scroll to top"
            >
              <img
                src="/images/logoz.png"
                alt="ZOBY CUSTOMS"
                className="h-20 w-auto"
              />
            </button>
            <p className="text-neutral-400 leading-relaxed">
              Specialiști în retrofit auto și personalizare, oferind soluții tehnice și estetice pentru transformarea completă a vehiculului tău.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Navigare</h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => scrollToSection('acasa')}
                  className="text-neutral-400 hover:text-platinum transition-colors duration-300"
                >
                  Servicii
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('servicii')}
                  className="text-neutral-400 hover:text-platinum transition-colors duration-300"
                >
                  Galerie
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('galerie')}
                  className="text-neutral-400 hover:text-platinum transition-colors duration-300"
                >
                  FAQ
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('faq')}
                  className="text-neutral-400 hover:text-platinum transition-colors duration-300"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Contact</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:+40733562810"
                  className="flex items-center space-x-2 text-neutral-400 hover:text-platinum transition-colors duration-300"
                >
                  <Phone size={18} />
                  <span>0733 562 810</span>
                </a>
              </li>
              <li className="flex items-center space-x-2 text-neutral-400">
                <MapPin size={18} />
                <span>București–Otopeni</span>
              </li>
              <li className="flex items-center space-x-4 pt-2">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-400 hover:text-platinum transition-colors duration-300"
                >
                  <Instagram size={22} />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-400 hover:text-platinum transition-colors duration-300"
                >
                  <Facebook size={22} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-neutral-800 pt-8 text-center text-neutral-500 text-sm">
          © 2025 ZOBY CUSTOMS. Toate drepturile rezervate.
        </div>
      </div>
    </footer>
  );
}

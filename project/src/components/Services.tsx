import { Wrench, Volume2, Sparkles, ArrowRight, Check } from 'lucide-react';

const services = [
  {
    icon: Wrench,
    title: 'Diagnoză Auto',
    description: 'Verificare completă a sistemelor electronice și mecanice. Identificare rapidă, soluții precise.',
    image: 'images/diagnosis.jpg',
    details: [
      'Scanare completă OBD2 și diagnosticare erori',
      'Verificare componente mecanice și electrice',
      'Rapoarte detaliate cu recomandări'
    ]
  },
  {
    icon: Volume2,
    title: 'Sisteme Audio',
    description: 'Instalare și calibrare de sisteme audio high-end, sunet curat și echilibrat, adaptat mașinii tale.',
    image: 'images/audio.jpg',
    details: [
      'Instalare amplificatoare, subwoofer-uri și difuzoare premium',
      'Calibrare DSP pentru acustică perfectă',
      'Izolare fonică și cablaj profesional'
    ]
  },
  {
    icon: Sparkles,
    title: 'Lumini Ambientale & Plafon Înstelat',
    description: 'Transformă interiorul mașinii într-o experiență unică cu lumini ambientale RGB și plafon înstelat personalizat.',
    image: 'images/stelute.jpg',
    details: [
      'LED RGB controlabile prin aplicație',
      'Plafon înstelat cu fibră optică',
      'Sincronizare cu muzică și efecte personalizate'
    ]
  },
];

export default function Services() {
  return (
    <section id="servicii" className="py-24 bg-radial-darker relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-xs sm:text-sm uppercase tracking-widest text-neutral-500 mb-6 font-semibold">SERVICIILE NOASTRE</p>
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Experiențe la care
            <span className="text-neutral-400"> excelăm</span>
          </h2>
          <div className="w-24 h-1 silver-divider mx-auto" />
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {services.map((service) => (
            <div
              key={service.title}
              className="group glass-card hover:border-platinum/30 hover:shadow-platinum-glow-md overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:-translate-y-2"
            >
              <div className="relative h-80 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/95 to-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center p-6">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100">
                    <h4 className="text-white text-xl font-bold mb-4 text-center">Ce include:</h4>
                    <ul className="space-y-3">
                      {service.details.map((detail, index) => (
                        <li
                          key={index}
                          className="flex items-start space-x-3 text-neutral-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                          style={{ transitionDelay: `${150 + index * 100}ms` }}
                        >
                          <Check className="w-5 h-5 text-silver-light flex-shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="bg-silver/20 backdrop-blur-sm border border-silver/50 rounded-full p-3">
                    <service.icon className="text-silver-light w-6 h-6" />
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-0 group-hover:translate-y-full group-hover:opacity-0 transition-all duration-500">
                  <service.icon className="text-neutral-400 w-12 h-12 mb-3" />
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {service.title}
                  </h3>
                  <p className="text-neutral-400 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="relative py-16 text-center">
          <div className="max-w-3xl mx-auto">
            <h3 className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight">
              Fiecare mașină este unică.
            </h3>
            <p className="text-xl md:text-2xl text-neutral-400 mb-10">
              Noi o transformăm într-o experiență care te reprezintă.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center space-x-2 bg-transparent border-2 border-silver hover:border-platinum hover:shadow-platinum-glow-md hover:text-platinum text-off-white-light font-semibold px-10 py-5 rounded-xl transition-all duration-300 hover:scale-105 hover:-translate-y-2 text-base"
            >
              <span>Contactează-ne</span>
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

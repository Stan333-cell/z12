import { CheckCircle } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';

export default function WhyChooseUs() {
  const features = [
    'Experiență peste 5 ani în personalizări auto',
    'Echipamente profesionale și materiale premium',
    'Servicii rapide, precise și garantate',
    'Consultanță gratuită și suport post-instalare',
    'Excelență în fiecare personalizare',
    'Transformăm vehiculele cu precizie și dedicare'
  ];

  const statistics = [
    { number: '5', label: 'Ani Experiență' },
    { number: '800+', label: 'Clienți Mulțumiți' },
    { number: '100%', label: 'Satisfacție Garantată' },
  ];

  const [featureVisibleItems, setFeatureVisibleItems] = useState<boolean[]>(new Array(features.length).fill(false));
  const [statsVisibleItems, setStatsVisibleItems] = useState<boolean[]>(new Array(statistics.length).fill(false));

  const featuresRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observerOptions = { threshold: 0.2, rootMargin: '0px' };

    const featuresObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setFeatureVisibleItems(new Array(features.length).fill(true));
      });
    }, observerOptions);

    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setStatsVisibleItems(new Array(statistics.length).fill(true));
      });
    }, observerOptions);

    if (featuresRef.current) featuresObserver.observe(featuresRef.current);
    if (statsRef.current) statsObserver.observe(statsRef.current);

    return () => {
      featuresObserver.disconnect();
      statsObserver.disconnect();
    };
  }, [features.length, statistics.length]);

  return (
    <section id="despre" className="relative py-24 overflow-hidden bg-radial-darker">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(45deg, transparent 48%, rgba(115, 115, 115, 0.1) 49%, rgba(115, 115, 115, 0.1) 51%, transparent 52%)`,
            backgroundSize: '20px 20px',
          }}
        />
      </div>

      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-20 items-center">
          {/* 🔹 Left side with background video */}
          <div className="relative z-10">
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl mb-6 sm:mb-8 lg:mb-10">
              <div className="relative w-full h-64 sm:h-80 md:h-96 lg:h-[600px] bg-black">
                {/* 🔸 Background video */}
                <video
                  className="absolute inset-0 w-full h-full object-cover opacity-80"
                  src="/videos/why.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                />
                {/* Dark overlay */}
                <div className="absolute inset-0 bg-black/30" />
              </div>

              <div className="absolute top-3 left-3 sm:top-4 sm:left-4 lg:top-6 lg:left-6 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 sm:px-4 sm:py-2">
                <span className="font-semibold text-black text-xs sm:text-sm">Procesul Nostru</span>
              </div>
            </div>

            {/* Stats cards */}
            <div ref={statsRef} className="grid grid-cols-3 gap-3 sm:gap-4 lg:gap-6">
              {statistics.map((stat, index) => (
                <div
                  key={index}
                  className={`glass-card p-3 sm:p-4 lg:p-6 text-center hover:shadow-platinum-glow-md hover:border-platinum/30 transition-all duration-300 hover:-translate-y-2 ${
                    statsVisibleItems[index] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  <div className="font-bold text-lg sm:text-xl lg:text-2xl text-neutral-300 mb-1 sm:mb-2">
                    {stat.number}
                  </div>
                  <div className="text-neutral-500 text-xs sm:text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* 🔹 Right side content */}
          <div className="relative z-10">
            <p className="text-xs sm:text-sm uppercase tracking-widest text-neutral-500 mb-6 font-semibold">
              DE CE SĂ NE ALEGI
            </p>
            <h2 className="font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-6 sm:mb-8 leading-tight text-white">
              Nu este doar personalizare.{' '}
              <span className="text-neutral-400">Este artă automotivă.</span>
            </h2>

            <p className="text-base sm:text-lg lg:text-xl text-neutral-400 mb-8 sm:mb-10 lg:mb-12 leading-relaxed">
              ZOBY CUSTOMS s-a născut din pasiunea pentru automobile și dorința de a oferi
              servicii de personalizare care depășesc așteptările. Cu o echipă de specialiști
              dedicați și utilizând cele mai avansate tehnici din industrie, transformăm
              fiecare vehicul într-o operă de artă.
            </p>

            <div ref={featuresRef} className="space-y-3 sm:space-y-4 mb-6 sm:mb-8 lg:mb-10">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className={`flex items-start transition-all duration-700 ${
                    featureVisibleItems[index]
                      ? 'opacity-100 translate-x-0'
                      : 'opacity-0 -translate-x-4'
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-silver-light mr-2 sm:mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-neutral-300 text-sm sm:text-base">{feature}</span>
                </div>
              ))}
            </div>

            <a
              href="https://wa.me/40733562810"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block w-full sm:w-auto bg-transparent border-2 border-silver hover:border-platinum hover:shadow-platinum-glow-md hover:text-platinum text-off-white-light font-semibold px-10 py-5 rounded-xl transition-all duration-300 hover:scale-105 hover:-translate-y-2 text-sm sm:text-base text-center"
            >
              Despre Noi
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

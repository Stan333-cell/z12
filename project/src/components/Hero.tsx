import { ArrowRight } from 'lucide-react';

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="acasa"
      className="relative h-screen flex items-center justify-center overflow-hidden bg-radial-dark"
    >
      {/* 🔹 Background video */}
      <video
        className="absolute inset-0 w-full h-full object-cover opacity-40"
        src="/videos/hero.mp4"  // <- change this to your actual video filename
        autoPlay
        loop
        muted
        playsInline
      />

      {/* 🔹 Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60 z-10" />

      {/* 🔹 Light blur orbs */}
      <div className="absolute inset-0 z-10 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-white/5 blur-[120px] rounded-full" />
      </div>

      {/* 🔹 Foreground content */}
      <div className="relative z-20 text-center px-6 max-w-5xl mx-auto">
        <div className="inline-flex items-center space-x-2 bg-black/40 backdrop-blur-sm border border-platinum/20 rounded-full px-4 py-2 mb-6">
          <div className="w-2 h-2 bg-platinum rounded-full animate-pulse"></div>
          <span className="text-sm text-neutral-300 font-medium">Retrofit Premium • București</span>
        </div>

        <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-2 tracking-tight">
          Artă automotivă
        </h1>
        <p className="text-6xl md:text-7xl lg:text-8xl font-bold text-neutral-400 mb-8 tracking-tight">
          dusă la perfecțiune
        </p>

        <p className="text-xl md:text-1xl text-neutral-300 mb-12 max-w-3xl mx-auto">
          Retrofit & personalizare auto de top, semnat ZOBY CUSTOMS.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => scrollToSection('servicii')}
            className="group relative px-8 py-4 bg-silver-glow hover:shadow-silver-glow-lg text-black font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-2 flex items-center space-x-2"
          >
            <span>Obține Estimare</span>
            <ArrowRight
              size={20}
              className="group-hover:translate-x-1 transition-transform"
            />
          </button>

          <button
            onClick={() => scrollToSection('galerie')}
            className="group relative px-8 py-4 bg-transparent border-2 border-silver hover:border-platinum hover:shadow-platinum-glow-md hover:text-platinum text-off-white-light font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-2 flex items-center space-x-2"
          >
            <span>Proiectele Noastre</span>
          </button>
        </div>
      </div>
    </section>
  );
}

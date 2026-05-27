import { ArrowRight, ExternalLink } from 'lucide-react';

const Hero = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        <div className="space-y-8">
          {/* Profile Photo */}
          <div className="flex justify-center pt-8">
            <img
              src="/perfil.jpg"
              alt="Yohan Villamarin"
              className="w-40 h-40 sm:w-48 sm:h-48 lg:w-56 lg:h-56 rounded-full object-cover shadow-2xl border-4 border-electric-blue dark:border-electric-violet"
            />
          </div>

          {/* Name */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-900 dark:text-white tracking-tight">
            Yohan Villamarin
          </h1>

          {/* Title */}
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-electric-blue dark:text-electric-violet">
            Desarrollador Full Stack Frontend & Backend
          </h2>

          {/* Slogan */}
          <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed">
            Construyendo soluciones web empresariales de alto impacto y arquitectura escalable.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <a
              href="#experience"
              className="group flex items-center gap-2 bg-electric-blue hover:bg-blue-600 text-white px-8 py-4 rounded-xl transition-all duration-300 font-semibold shadow-lg hover:shadow-xl hover:scale-105"
            >
              <span>Ver Proyectos</span>
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="https://linkedin.com/in/yohanvillamarin"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-slate-200 dark:bg-zinc-800 hover:bg-slate-300 dark:hover:bg-zinc-700 text-slate-900 dark:text-white px-8 py-4 rounded-xl transition-all duration-300 font-semibold shadow-md hover:shadow-lg hover:scale-105"
            >
              <ExternalLink size={20} />
              <span>Contactar</span>
            </a>
          </div>

          {/* Scroll indicator */}
          <div className="pt-16 animate-bounce">
            <a
              href="#about"
              className="text-slate-400 hover:text-electric-blue dark:hover:text-electric-violet transition-colors"
            >
              <svg
                className="w-6 h-6 mx-auto"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

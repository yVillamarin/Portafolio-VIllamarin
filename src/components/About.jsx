import { Target, Zap, Users, Code } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: Target,
      title: 'Enfoque Analítico',
      description: 'Capacidad para descomponer problemas complejos y encontrar soluciones eficientes.',
    },
    {
      icon: Zap,
      title: 'Versatilidad',
      description: 'Experiencia en múltiples tecnologías y frameworks, adaptándome a las necesidades del proyecto.',
    },
    {
      icon: Users,
      title: 'Orientado a Resultados',
      description: 'Compromiso con la entrega de productos de alta calidad que cumplen los objetivos de negocio.',
    },
    {
      icon: Code,
      title: 'Entornos Ágiles',
      description: 'Experiencia trabajando con metodologías Scrum y desarrollo iterativo.',
    },
  ];

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-100 dark:bg-zinc-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Sobre Mí
          </h2>
          <div className="w-24 h-1 bg-electric-blue dark:bg-electric-violet mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - Profile Photo */}
          <div className="flex justify-center lg:justify-center lg:sticky lg:top-24">
            <img
              src="/perfil.jpg"
              alt="Yohan Villamarin"
              className="w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-2xl object-cover shadow-2xl border-4 border-electric-blue dark:border-electric-violet"
            />
          </div>

          {/* Right Column - Description & Features */}
          <div className="space-y-12">
            {/* Description */}
            <div className="space-y-6">
              <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
                Soy un desarrollador Full Stack apasionado por crear soluciones web empresariales de alto impacto.
                Mi enfoque combina pensamiento analítico con creatividad para construir arquitecturas escalables
                y experiencias de usuario excepcionales.
              </p>
              <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
                Con experiencia en desarrollo frontend y backend, me especializo en tecnologías modernas como
                React, Next.js, Angular, y Node.js. Me caracterizo por mi capacidad para adaptarme rápidamente
                a nuevos desafíos y mi compromiso con la excelencia técnica.
              </p>
              <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
                Trabajo de forma colaborativa en entornos ágiles, valorando la comunicación efectiva y la
                mejora continua. Mi objetivo es contribuir significativamente al éxito de los proyectos
                mediante código limpio, arquitecturas robustas y soluciones innovadoras.
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-zinc-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border border-slate-200 dark:border-zinc-700"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-electric-blue/10 dark:bg-electric-violet/10 rounded-lg">
                      <feature.icon className="w-6 h-6 text-electric-blue dark:text-electric-violet" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

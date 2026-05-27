import { Briefcase, Calendar, MapPin, ChevronRight, ExternalLink } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      company: 'Beta Core',
      position: 'Desarrollador Full Stack',
      period: '2024 - Presente',
      location: 'Remoto',
      projects: [
        {
          name: 'Proyecto Wipa',
          description: 'Desarrollo de aplicación web con React/Next.js, implementando dashboards en tiempo real y sistema de rutas optimizado.',
          technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
        },
        {
          name: 'Proyecto Vira',
          description: 'Desarrollo de plataforma de gestión de flotas utilizando Angular y APIs REST para seguimiento en tiempo real.',
          technologies: ['Angular', 'Node.js', 'APIs REST', 'PostgreSQL'],
        },
      ],
    },
    {
      company: 'Pangea Technologies',
      position: 'Desarrollador Frontend y Backend',
      period: '2022 - 2024',
      location: 'Remoto',
      projects: [
        {
          name: 'Módulo de Débitos de Servicios',
          description: 'Desarrollo de módulo financiero crítico para procesamiento de débitos automáticos con integración a sistemas bancarios.',
          technologies: ['.NET', 'C#', 'SQL Server', 'APIs REST'],
        },
        {
          name: 'Renovación/Embozado de Tarjetas',
          description: 'Implementación de sistema para gestión de renovación y embozado de tarjetas de crédito con validaciones de seguridad.',
          technologies: ['React', 'Node.js', 'JWT', 'PostgreSQL'],
        },
        {
          name: 'Flujos de Préstamos Automatizados',
          description: 'Desarrollo de flujos automatizados para solicitud y aprobación de préstamos integrando Prometeo API para validación financiera.',
          technologies: ['Angular', 'Express.js', 'Prometeo API', 'Microservicios'],
        },
      ],
    },
    {
      company: 'Freelance',
      position: 'Desarrollador de Landing Pages y Menús Digitales',
      period: '2023 - Presente',
      location: 'Remoto',
      projects: [
        {
          name: 'Pizza Truk Menu',
          description: 'Menú digital interactivo para pizzería con catálogo de productos, carrito de compras y sistema de pedidos online.',
          technologies: ['React', 'Vite', 'Tailwind CSS', 'JavaScript'],
          link: 'https://pizza-truk-menu.vercel.app/',
        },
        {
          name: 'Studio Greisy',
          description: 'Landing page profesional para salón de belleza con SEO optimizado, sistema de agendamiento y diseño responsive.',
          technologies: ['React', 'Vite', 'Tailwind CSS', 'SEO'],
          link: 'https://studio-greisy-v.vercel.app/',
        },
        {
          name: 'Burger House',
          description: 'Landing page para hamburguesería con menú digital, galería de productos y sección de contacto.',
          technologies: ['React', 'Vite', 'CSS3', 'JavaScript'],
          link: 'https://yvillamarin.github.io/proyect-hamburguesas/',
        },
        {
          name: 'Ferretería Industrial',
          description: 'Landing page para ferretería con catálogo de herramientas, materiales de construcción y sistema de contacto.',
          technologies: ['React', 'Vite', 'Tailwind CSS', 'JavaScript'],
          link: 'https://yvillamarin.github.io/proyect-ferreteria/',
        },
        {
          name: 'Andrea Ceballos',
          description: 'Landing page para estratega de redes sociales con diseño moderno, optimización SEO y integración con redes sociales.',
          technologies: ['React', 'Vite', 'Tailwind CSS', 'SEO'],
          link: 'https://andrea-ceballos.vercel.app/',
        },
      ],
    },
  ];

  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-100 dark:bg-zinc-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Experiencia
          </h2>
          <div className="w-24 h-1 bg-electric-blue dark:bg-electric-violet mx-auto rounded-full"></div>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-4 h-full w-0.5 bg-electric-blue dark:bg-electric-violet"></div>

          {experiences.map((exp, index) => (
            <div
              key={index}
              className="relative mb-12 md:mb-16"
            >
              {/* Timeline Dot */}
              <div className="absolute left-4 w-4 h-4 bg-electric-blue dark:bg-electric-violet rounded-full border-4 border-white dark:border-zinc-900 z-10"></div>

              <div
                className="ml-12 md:ml-12"
              >
                <div className="bg-white dark:bg-zinc-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border border-slate-200 dark:border-zinc-700">
                  {/* Company Header */}
                  <div className="flex items-start gap-3 mb-4">
                    <Briefcase className="w-6 h-6 text-electric-blue dark:text-electric-violet flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                        {exp.company}
                      </h3>
                      <p className="text-lg font-semibold text-electric-blue dark:text-electric-violet">
                        {exp.position}
                      </p>
                    </div>
                  </div>

                  {/* Meta Info */}
                  <div className="flex flex-wrap gap-4 mb-4 text-sm text-slate-600 dark:text-slate-400">
                    <div className="flex items-center gap-2">
                      <Calendar size={16} />
                      <span>{exp.period}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin size={16} />
                      <span>{exp.location}</span>
                    </div>
                  </div>

                  {/* Projects */}
                  <div className="space-y-4">
                    {exp.projects.map((project, projectIndex) => (
                      <div
                        key={projectIndex}
                        className="bg-slate-50 dark:bg-zinc-700 p-4 rounded-lg border border-slate-200 dark:border-zinc-600 hover:border-electric-blue dark:hover:border-electric-violet transition-colors duration-200"
                      >
                        <div className="flex items-start gap-2">
                          <ChevronRight className="w-5 h-5 text-electric-blue dark:text-electric-violet flex-shrink-0 mt-0.5" />
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h4 className="font-semibold text-slate-900 dark:text-white">
                                {project.name}
                              </h4>
                              {project.link && (
                                <a
                                  href={project.link}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-electric-blue dark:text-electric-violet hover:text-blue-600 dark:hover:text-violet-400 transition-colors"
                                  aria-label={`Ver ${project.name}`}
                                >
                                  <ExternalLink size={16} />
                                </a>
                              )}
                            </div>
                            <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">
                              {project.description}
                            </p>
                            <div className="flex flex-wrap gap-2 mb-3">
                              {project.technologies.map((tech, techIndex) => (
                                <span
                                  key={techIndex}
                                  className="px-2 py-1 bg-electric-blue/10 dark:bg-electric-violet/10 text-electric-blue dark:text-electric-violet rounded text-xs font-medium"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                            {project.link && (
                              <a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 bg-electric-blue hover:bg-blue-600 dark:bg-electric-violet dark:hover:bg-violet-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 shadow-md hover:shadow-lg"
                              >
                                <ExternalLink size={14} />
                                <span>Ir al sitio web</span>
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;

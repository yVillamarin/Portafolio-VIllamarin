import { GraduationCap, Calendar, Award } from 'lucide-react';

const Education = () => {
  const education = [
    {
      degree: 'Ingeniero en Informática',
      institution: 'Universidad',
      period: '2018 - 2023',
      description: 'Formación integral en ciencias de la computación, desarrollo de software, arquitectura de sistemas y gestión de proyectos tecnológicos.',
    },
    {
      degree: 'TSU en Informática',
      institution: 'Instituto Universitario',
      period: '2015 - 2018',
      description: 'Especialización técnica en desarrollo de software, bases de datos y redes de computadoras.',
    },
    {
      degree: 'Técnico Medio',
      institution: 'Escuela Técnica',
      period: '2012 - 2015',
      description: 'Fundamentos técnicos en informática, programación básica y mantenimiento de sistemas.',
    },
  ];

  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Educación
          </h2>
          <div className="w-24 h-1 bg-electric-blue dark:bg-electric-violet mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {education.map((edu, index) => (
            <div
              key={index}
              className="bg-white dark:bg-zinc-800 p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border border-slate-200 dark:border-zinc-700 group"
            >
              {/* Icon */}
              <div className="w-16 h-16 bg-electric-blue/10 dark:bg-electric-violet/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-electric-blue/20 dark:group-hover:bg-electric-violet/20 transition-colors duration-300">
                <GraduationCap className="w-8 h-8 text-electric-blue dark:text-electric-violet" />
              </div>

              {/* Degree */}
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                {edu.degree}
              </h3>

              {/* Institution */}
              <p className="text-electric-blue dark:text-electric-violet font-semibold mb-4">
                {edu.institution}
              </p>

              {/* Period */}
              <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 mb-4">
                <Calendar size={16} />
                <span className="text-sm">{edu.period}</span>
              </div>

              {/* Description */}
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                {edu.description}
              </p>

              {/* Award Icon */}
              <div className="mt-6 pt-6 border-t border-slate-200 dark:border-zinc-700">
                <div className="flex items-center gap-2 text-slate-500 dark:text-slate-500">
                  <Award size={16} />
                  <span className="text-xs font-medium">Título Obtenido</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;

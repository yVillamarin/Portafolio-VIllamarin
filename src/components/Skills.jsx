import { Layout, Database, Wrench, Palette } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      icon: Layout,
      title: 'Frontend',
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
      skills: [
        'React',
        'Next.js',
        'Angular',
        'Vue 2/Vue 3',
        'Quasar',
        'TypeScript',
        'JavaScript ES6+',
        'Tailwind CSS',
        'Bootstrap',
        'HTML5',
        'CSS3',
        'Figma',
      ],
    },
    {
      icon: Database,
      title: 'Backend & BD',
      color: 'text-green-500',
      bgColor: 'bg-green-500/10',
      skills: [
        'Node.js',
        'Express.js',
        '.NET',
        'APIs REST',
        'Microservicios',
        'JWT',
        'SQL',
        'PostgreSQL',
        'Diseño relacional',
      ],
    },
    {
      icon: Wrench,
      title: 'Herramientas',
      color: 'text-orange-500',
      bgColor: 'bg-orange-500/10',
      skills: [
        'Git',
        'GitHub',
        'GitLab',
        'Postman',
        'npm',
        'CI/CD básico',
        'Scrum / Ágil',
      ],
    },
    {
      icon: Palette,
      title: 'Otros',
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10',
      skills: [
        'Flutter (básico)',
        'Visual Design UI/UX',
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Habilidades
          </h2>
          <div className="w-24 h-1 bg-electric-blue dark:bg-electric-violet mx-auto rounded-full"></div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-white dark:bg-zinc-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border border-slate-200 dark:border-zinc-700 overflow-hidden"
            >
              {/* Header */}
              <div className={`p-6 ${category.bgColor} border-b border-slate-200 dark:border-zinc-700`}>
                <div className="flex items-center gap-3">
                  <category.icon className={`w-8 h-8 ${category.color}`} />
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    {category.title}
                  </h3>
                </div>
              </div>

              {/* Skills List */}
              <div className="p-6">
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-3 py-1.5 bg-slate-100 dark:bg-zinc-700 text-slate-700 dark:text-slate-300 rounded-lg text-sm font-medium hover:bg-electric-blue/10 dark:hover:bg-electric-violet/10 hover:text-electric-blue dark:hover:text-electric-violet transition-all duration-200 cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

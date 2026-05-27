import { ExternalLink, Mail, Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: ExternalLink,
      href: 'https://linkedin.com/in/yohanvillamarin',
      label: 'LinkedIn',
    },
    {
      icon: ExternalLink,
      href: 'https://github.com/yohanvillamarin',
      label: 'GitHub',
    },
    {
      icon: Mail,
      href: 'mailto:yohanvillamarin@gmail.com',
      label: 'Email',
    },
  ];

  return (
    <footer className="bg-slate-900 dark:bg-zinc-950 text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4">Yohan Villamarin</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Desarrollador Full Stack apasionado por construir soluciones web empresariales de alto impacto.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#about"
                  className="text-slate-400 hover:text-electric-blue dark:hover:text-electric-violet transition-colors duration-200 text-sm"
                >
                  Sobre Mí
                </a>
              </li>
              <li>
                <a
                  href="#skills"
                  className="text-slate-400 hover:text-electric-blue dark:hover:text-electric-violet transition-colors duration-200 text-sm"
                >
                  Habilidades
                </a>
              </li>
              <li>
                <a
                  href="#experience"
                  className="text-slate-400 hover:text-electric-blue dark:hover:text-electric-violet transition-colors duration-200 text-sm"
                >
                  Experiencia
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-slate-400 hover:text-electric-blue dark:hover:text-electric-violet transition-colors duration-200 text-sm"
                >
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Sígueme</h4>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-10 h-10 bg-slate-800 hover:bg-electric-blue dark:hover:bg-electric-violet rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110"
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-400 text-sm">
            © {currentYear} Yohan Villamarin. Todos los derechos reservados.
          </p>
          
        </div>
      </div>
    </footer>
  );
};

export default Footer;

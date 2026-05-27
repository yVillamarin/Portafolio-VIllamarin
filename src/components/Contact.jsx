import { Send, Phone } from 'lucide-react';
import { useState } from 'react';

const GmailIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="32" height="32">
    <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"/>
  </svg>
);

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="32" height="32">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="32" height="32">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, message } = formData;
    const subject = `Contacto desde Portafolio - ${name}`;
    const body = `Nombre: ${name}\nCorreo: ${email}\n\nMensaje:\n${message}`;
    const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=yohanvillamarin@gmail.com&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(gmailLink, '_blank');
  };
  const contactInfo = [
    {
      icon: GmailIcon,
      label: 'Gmail',
      value: 'yohanvillamarin@gmail.com',
      link: 'mailto:yohanvillamarin@gmail.com?subject=Contacto%20desde%20Portafolio%20-%20Proyecto%20Web',
      color: 'text-red-500',
      bgColor: 'bg-red-500/10',
    },
    {
      icon: LinkedInIcon,
      label: 'LinkedIn',
      value: 'linkedin.com/in/yohanvillamarin',
      link: 'https://linkedin.com/in/yohanvillamarin',
      color: 'text-blue-600',
      bgColor: 'bg-blue-600/10',
    },
    {
      icon: Phone,
      label: 'Teléfono',
      value: '3115386777',
      link: 'tel:3115386777',
      color: 'text-green-500',
      bgColor: 'bg-green-500/10',
    },
    {
      icon: WhatsAppIcon,
      label: 'WhatsApp',
      value: '+58 424 772 2585',
      link: 'https://wa.me/584247722585?text=Hola%20Yohan%20Villamarin%2C%20me%20interesar%C3%ADa%20una%20landing%20para%20mi%20negocio',
      color: 'text-green-600',
      bgColor: 'bg-green-600/10',
    },
  ];

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-100 dark:bg-zinc-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Contacto
          </h2>
          <div className="w-24 h-1 bg-electric-blue dark:bg-electric-violet mx-auto rounded-full"></div>
          <p className="mt-6 text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            ¿Tienes un proyecto en mente o quieres colaborar? No dudes en contactarme.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {contactInfo.map((contact, index) => (
            <a
              key={index}
              href={contact.link}
              target={contact.label === 'LinkedIn' ? '_blank' : undefined}
              rel={contact.label === 'LinkedIn' ? 'noopener noreferrer' : undefined}
              className="bg-white dark:bg-zinc-800 p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border border-slate-200 dark:border-zinc-700 group"
            >
              {/* Icon */}
              <div className={`w-16 h-16 ${contact.bgColor} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <contact.icon className={`w-8 h-8 ${contact.color}`} />
              </div>

              {/* Label */}
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-2">
                {contact.label}
              </p>

              {/* Value */}
              <p className="text-lg font-semibold text-slate-900 dark:text-white group-hover:text-electric-blue dark:group-hover:text-electric-violet transition-colors duration-200 break-words">
                {contact.value}
              </p>
            </a>
          ))}
        </div>

        {/* Contact Form (Static) */}
        <div className="max-w-2xl mx-auto">
          <div className="bg-white dark:bg-zinc-800 p-8 rounded-xl shadow-lg border border-slate-200 dark:border-zinc-700">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 text-center">
              Envíame un mensaje
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
                >
                  Nombre
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-zinc-700 border border-slate-300 dark:border-zinc-600 rounded-lg focus:ring-2 focus:ring-electric-blue dark:focus:ring-electric-violet focus:border-transparent outline-none transition-all duration-200 text-slate-900 dark:text-white"
                  placeholder="Tu nombre"
                  required
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
                >
                  Correo
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-zinc-700 border border-slate-300 dark:border-zinc-600 rounded-lg focus:ring-2 focus:ring-electric-blue dark:focus:ring-electric-violet focus:border-transparent outline-none transition-all duration-200 text-slate-900 dark:text-white"
                  placeholder="tu@email.com"
                  required
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
                >
                  Mensaje
                </label>
                <textarea
                  id="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-zinc-700 border border-slate-300 dark:border-zinc-600 rounded-lg focus:ring-2 focus:ring-electric-blue dark:focus:ring-electric-violet focus:border-transparent outline-none transition-all duration-200 text-slate-900 dark:text-white resize-none"
                  placeholder="Tu mensaje..."
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-electric-blue hover:bg-blue-600 text-white px-8 py-4 rounded-xl transition-all duration-300 font-semibold shadow-lg hover:shadow-xl hover:scale-105"
              >
                <Send size={20} />
                <span>Enviar Mensaje</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

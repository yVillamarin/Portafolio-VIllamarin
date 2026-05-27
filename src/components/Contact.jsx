import { Mail, ExternalLink, Phone, Send, MessageCircle } from 'lucide-react';
import { useState } from 'react';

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
      icon: Mail,
      label: 'Correo',
      value: 'yohanvillamarin@gmail.com',
      link: 'mailto:yohanvillamarin@gmail.com?subject=Contacto%20desde%20Portafolio%20-%20Proyecto%20Web',
      color: 'text-red-500',
      bgColor: 'bg-red-500/10',
    },
    {
      icon: ExternalLink,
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
      icon: MessageCircle,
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

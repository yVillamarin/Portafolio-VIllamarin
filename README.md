# Portafolio Profesional - Yohan Villamarin

Portafolio web profesional de desarrollo de software construido con React, Vite y Tailwind CSS.

## 🚀 Características

- **Diseño Minimalista y Moderno**: Interfaz limpia y profesional con modo oscuro nativo
- **Responsive**: 100% adaptado para móviles, tablets y escritorio
- **Modo Oscuro**: Toggle de tema claro/oscuro con persistencia en localStorage
- **Smooth Scroll**: Navegación suave entre secciones
- **Componentes Modulares**: Arquitectura basada en componentes reutilizables
- **Interactividad**: Efectos hover sutiles y transiciones animadas
- **Esquema de Colores**: Fondos oscuros tipo Slate/Zinc con acentos en azul eléctrico y violeta técnico

## 🛠️ Tecnologías Utilizadas

- **React 18** - Biblioteca JavaScript para construir interfaces de usuario
- **Vite** - Build tool rápido y optimizado para desarrollo
- **Tailwind CSS** - Framework CSS utility-first para estilos
- **Lucide React** - Biblioteca de iconos modernos y limpios

## 📁 Estructura del Proyecto

```
portfolio-yohan/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx       # Navegación fija con toggle de modo oscuro
│   │   ├── Hero.jsx         # Sección principal con nombre y CTA
│   │   ├── About.jsx        # Perfil profesional
│   │   ├── Skills.jsx       # Habilidades técnicas categorizadas
│   │   ├── Experience.jsx   # Timeline de experiencia laboral
│   │   ├── Education.jsx    # Títulos académicos
│   │   ├── Contact.jsx      # Formulario de contacto e información
│   │   └── Footer.jsx       # Pie de página con enlaces sociales
│   ├── App.jsx              # Componente principal que une todos los componentes
│   ├── index.css            # Estilos globales y directivas de Tailwind
│   └── main.jsx             # Punto de entrada de la aplicación
├── tailwind.config.js       # Configuración de Tailwind CSS
├── postcss.config.js        # Configuración de PostCSS
└── package.json             # Dependencias del proyecto
```

## 📦 Instalación

1. **Clonar el repositorio** (si aplica)
   ```bash
   git clone <repository-url>
   cd portfolio-yohan
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Iniciar el servidor de desarrollo**
   ```bash
   npm run dev
   ```

4. **Abrir en el navegador**
   ```
   http://localhost:5173
   ```

## 🏗️ Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Crea una versión de producción optimizada
- `npm run lint` - Ejecuta ESLint para verificar el código
- `npm run preview` - Previsualiza la versión de producción localmente

## 🎨 Personalización

### Colores Personalizados

Los colores personalizados se definen en `tailwind.config.js`:

```javascript
colors: {
  electric: {
    blue: '#3b82f6',
    violet: '#8b5cf6',
  },
}
```

### Modificar Información del Portafolio

Cada componente contiene la información correspondiente que puedes personalizar:

- **Navbar.jsx**: Enlaces de navegación y funcionalidad de descarga de CV
- **Hero.jsx**: Nombre, título y eslogan
- **About.jsx**: Descripción profesional
- **Skills.jsx**: Lista de habilidades técnicas
- **Experience.jsx**: Experiencia laboral y proyectos
- **Education.jsx**: Títulos académicos
- **Contact.jsx**: Información de contacto
- **Footer.jsx**: Enlaces sociales y copyright

## 🌙 Modo Oscuro

El modo oscuro se maneja automáticamente basándose en:
1. Preferencia del sistema operativo
2. Valor almacenado en localStorage
3. Toggle manual en la barra de navegación

## 📱 Responsive Design

El portafolio está optimizado para:
- **Móvil**: < 768px
- **Tablet**: 768px - 1024px
- **Escritorio**: > 1024px

## 🚀 Despliegue

### Vercel

```bash
npm install -g vercel
vercel
```

### Netlify

```bash
npm run build
# Sube la carpeta 'dist' a Netlify
```

### GitHub Pages

1. Construye el proyecto: `npm run build`
2. Sube a GitHub
3. Configura GitHub Pages para usar la carpeta `dist`

## 📝 Licencia

Este proyecto es de uso personal para el portafolio profesional de Yohan Villamarin.

## 👤 Contacto

- **Email**: yohanvillamarin@gmail.com
- **LinkedIn**: linkedin.com/in/yohanvillamarin
- **Teléfono**: 3115386777 / +58 424 772 2585

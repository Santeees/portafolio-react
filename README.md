# Portafolio Personal con IA

Un portafolio moderno y responsivo construido con React, TypeScript, Tailwind CSS y un chatbot integrado con OpenAI.

## Características

- 🎨 **Diseño Moderno**: Interfaz limpia y profesional con animaciones suaves
- 🌓 **Modo Claro/Oscuro**: Tema persistente que se adapta a las preferencias del usuario
- 🌍 **Multiidioma**: Soporte para Español e Inglés
- 🤖 **Chatbot IA**: Integración con OpenAI para responder preguntas sobre tu experiencia
- 📱 **Responsive**: Optimizado para todos los dispositivos
- ⚡ **Rendimiento**: Construido con Vite para carga rápida
- 🎭 **Animaciones**: Transiciones suaves con Framer Motion

## Tecnologías

- **Frontend**: React 18, TypeScript, Vite
- **Estilos**: Tailwind CSS
- **Animaciones**: Framer Motion
- **Iconos**: Lucide React
- **IA**: OpenAI API
- **Email**: EmailJS (para formulario de contacto)

## Instalación y Configuración

### 1. Instalar dependencias

```bash
npm install
```

### 2. Configurar variables de entorno

Copia el archivo `.env.example` a `.env`:

Edita el archivo `.env` y agrega tu API key de OpenAI:

```env
VITE_OPENAI_API_KEY=tu_api_key_aqui
```

### 3. Ejecutar en desarrollo

```bash
npm run dev
```

### Traducciones

Las traducciones se encuentran en `src/config/translations.ts`. Puedes:

- Modificar textos existentes
- Agregar nuevos idiomas
- Personalizar mensajes del chatbot

### Estilos

Los estilos están configurados en:

- `tailwind.config.js`: Colores, fuentes y animaciones personalizadas
- `src/index.css`: Estilos globales y componentes base

### Chatbot

El chatbot está configurado en `src/contexts/ChatContext.tsx`:

- Personaliza el prompt del sistema
- Ajusta el modelo de OpenAI
- Modifica el comportamiento de respuestas

## Configuración del Chatbot

### Obtener API Key de OpenAI

1. Ve a [OpenAI Platform](https://platform.openai.com/api-keys)
2. Crea una cuenta o inicia sesión
3. Genera una nueva API key
4. Cópiala en tu archivo `.env`

### Personalizar el Prompt

En `src/contexts/ChatContext.tsx`, modifica el `systemPrompt` para personalizar cómo responde el chatbot:

## Configuración del Formulario de Contacto

Para que el formulario de contacto funcione, puedes:

1. **EmailJS** (Recomendado): Configura EmailJS para envío de emails
2. **Backend personalizado**: Implementa tu propio endpoint
3. **Servicios de terceros**: Integra con Netlify Forms, Formspree, etc.

## Personalización de Colores

En `tailwind.config.js`, personaliza la paleta de colores:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        50: '#eff6ff',
        // ... más colores
        900: '#1e3a8a',
      },
    },
  },
},
```

## Roadmap

- [ ] Mejorar IA
- [ ] Análiticas integradas
- [ ] Responsive Design
- [ ] Más idiomas

---

¡Gracias por conocerme! 👋
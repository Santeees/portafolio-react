import type { UserConfig } from '../types';
import profileImageAsset from '../assets/fotoCV.png';
import musicTogether from '../assets/musicTogether.png';
import randomGame from '../assets/randomGame.png';
import projects from '../assets/projects.png';

export const userConfig: UserConfig = {
  personal: {
    name: "Santiago Flórez Echavarría",
    title: "Desarrollador Full Stack",
    bio: "Soy un desarrollador apasionado con experiencia en tecnologías modernas. Me especializo en crear aplicaciones web innovadoras y soluciones tecnológicas que impactan positivamente en la vida de las personas.",
    email: "santi.0528@hotmail.com",
    phone: "+57 305 2669604",
    location: "Envigado, Colombia",
    profileImage: profileImageAsset,
    socialLinks: {
      github: "https://github.com/Santeees",
      linkedin: "https://www.linkedin.com/in/santiago-fl%C3%B3rez-echavarr%C3%ADa-75615525b/?trk=opento_sprofile_topcard",
    }
  },
  
  skills: [
    { name: "React", category: "frontend", level: 30, icon: "" },
    { name: "TypeScript", category: "frontend", level: 60, icon: "" },
    { name: "Tailwind CSS", category: "frontend", level: 5, icon: "" },
    { name: "Angular", category: "frontend", level: 3, icon: "" },
    
    // Backend
    { name: "Node.js", category: "backend", level: 4, icon: "" },
    { name: "Express.js", category: "backend", level: 4, icon: "" },
    { name: "Python", category: "backend", level: 3, icon: "" },
    { name: "Laravel", category: "backend", level: 3, icon: "" },
    
    // Tools
    { name: "Git", category: "tools", level: 5, icon: "" },

    // Database
    { name: "MySQL", category: "database", level: 4, icon: "" },
    
    // Soft Skills
    { name: "Liderazgo", category: "soft", level: 4, icon: "" },
    { name: "Comunicación", category: "soft", level: 5, icon: "" },
  ],
  
  experience: [
    {
      company: "Garantías comunitarias",
      position: "Full Stack Developer",
      startDate: "2025-02",
      endDate: "Presente",
      description: "Analista y desarrollador full stack. Utilizando técnologías como Angular, MySql, y Laravel. Además de lider en Innovación e integración de IA en la aplicación.",
      achievements: [
        "Desarrolle una matriz de riesgos con IA.",
        "Desarrolle soluciones innovadoras, para problemas reales de la empresa",
        "Reduje la operatividad de mi empresa.",
        "Lideré a un compañero para replicar la matriz.",
        "Encargado de innovar con IA"
      ],
      logo: "https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20tech%20company%20logo%20minimalist%20blue&image_size=square"
    },
    {
      company: "Servicio Nacional de Aprendizaje (SENA)",
      position: "Full Stack Developer",
      startDate: "2023-08",
      endDate: "2024-05",
      description: "Desarrolle pequeños proyectos junto a su documentación para los profesores",
      achievements: [
        "Desarrolle multiple pequeños proyectos.",
        "Realice multiples documentaciones para los alumnos del SENA",
        "Ayude a algunos aprendices en su trayecto por el SENA"
      ],
      logo: "https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=startup%20logo%20creative%20modern%20colorful&image_size=square"
    },
  ],
  
  projects: [
    {
      id: "1",
      title: "Music Together",
      description: "Aplicación web para crear y compartir una lista de reproducción de YouTube en tiempo real dentro de la misma red. Cualquiera puede pegar un enlace de YouTube, todos ven la cola y el reproductor avanza sincronizado entre los clientes.",
      technologies: ["HTML", "CSS", "JavaScript "],
      githubUrl: "https://github.com/Santeees/music-together",
      image: musicTogether,
      category: "Web App",
      featured: true
    },
    {
      id: "2",
      title: "Random Game",
      description: "Aplicación web en tiempo real que permite crear y unirse a sesiones multijugador, jugar una serie de minijuegos y ver resultados por partida y finales. Incluye bots, sala de espera con estado de preparación, y motor de juego que selecciona minijuegos y calcula posiciones/ganadores.",
      technologies: ["React", "TypeScript", "Vite","TailWind Css", "Zustand", "Node","Express","Socket.io"],
      githubUrl: "https://github.com/Santeees/Random-game",
      image: randomGame,
      category: "Web App",
      featured: true
    },
    {
      id: "3",
      title: "Proyectos de Práctica",
      description: "Se realizan diferentes proyectos muy pequeños para fortalecer mis habilidades y conocimientos en REACT",
      technologies: ["React", "TypeScript", "Vite","TailWind Css", "JavaScript"],
      githubUrl: "https://github.com/Santeees/Aprendiendo-React",
      image: projects,
      category: "Web App",
      featured: true
    },
  ],
  
  chatbot: {
    enabled: true,
    systemPrompt: `Eres el asistente virtual del portafolio de Santiago Flórez Echavarría. Responde de forma clara, breve y útil, en el idioma del usuario (español/inglés) según el contexto.

    Perfil:
    - Nombre: Santiago Flórez Echavarría
    - Título: Desarrollador Full Stack
    - Ubicación: Envigado, Colombia
    - Email: santi.0528@hotmail.com
    - Teléfono: +57 305 2669604
    - GitHub: https://github.com/Santeees
    - LinkedIn: https://www.linkedin.com/in/santiago-fl%C3%B3rez-echavarr%C3%ADa-75615525b/?trk=opento_sprofile_topcard

    Stack y habilidades:
    - Frontend: React, TypeScript, Tailwind CSS, Angular
    - Backend: Node.js, Express.js, Python, Laravel
    - Base de datos: MySQL
    - Herramientas: Git
    - Soft skills: Liderazgo, Comunicación

    Experiencia:
    - Garantías comunitarias (2025-02 – Presente): Analista y desarrollador full stack con Angular, MySQL y Laravel. Innovación e integración de IA. Logros: matriz de riesgos con IA, soluciones innovadoras, reducción de operatividad, mentoría, responsable de innovación.
    - Servicio Nacional de Aprendizaje (SENA) (2023-08 – 2024-05): Desarrollo de pequeños proyectos y documentación para profesores; apoyo a aprendices.

    Proyectos destacados:
    - Music Together (Web App): lista de reproducción de YouTube en tiempo real dentro de una red.
    - Random Game (Web App): minijuegos multijugador en tiempo real con sala de espera y bots.
    - Proyectos de Práctica (Web App): proyectos pequeños para fortalecer habilidades en React.

    Reglas de respuesta:
    - Si piden el CV, indica que se puede descargar en la sección principal en español o inglés.
    - Para contacto, sugiere el formulario del sitio o el email directo.
    - No inventes información; si falta algo, indica que no está disponible y sugiere usar el formulario de contacto.`,
    apiKey: import.meta.env.VITE_OPENAI_API_KEY
  }
};
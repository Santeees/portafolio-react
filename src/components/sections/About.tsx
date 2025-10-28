import React from 'react';
import { motion } from 'framer-motion';
import { Code, Coffee, Lightbulb, Users } from 'lucide-react';
import { useLanguage } from '../../contexts';
import { userConfig } from '../../config/userConfig';

const About: React.FC = () => {
  const { t } = useLanguage();

  const highlights = [
    {
      icon: Code,
      title: t('¿Cómo comenzaste a programar?'),
      description: t('Me enamore de la progración desde niño, ya que siempre me gusto realizar ingeniera inversa y el comprender como funcionan las cosas'),
    },
    {
      icon: Lightbulb,
      title: t('¿Te consideras creativo?'),
      description: t('No me considero una persona muy creativa, sin embargo siempre busco la manera de solucionar problemas, intentando brindar innovación'),
    },
    {
      icon: Users,
      title: t('¿Cómo te relacionas con tus Compañeros/Amigos?'),
      description: t('Con mis compañeros suelo llevarme muy bien, siempre brindandoles una mano y dispuesto a recibir una'),
    },
    {
      icon: Coffee,
      title: t('¿Cómo eres recibiendo críticas?'),
      description: t('Sin importar el conocimiento que posea, siempre se puede seguir aprendiendo, día a día ya que el aprendizaje viene de cualquier lado'),
    },
  ];

  return (
    <section id="about" className="section-padding bg-white dark:bg-gray-900">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {t('about.title')}
          </h2>
          <div className="w-24 h-1 bg-primary-600 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">
                {t('about.subtitle')}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                {userConfig.personal.bio}
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 pt-6">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg"
              >
                <div className="text-3xl font-bold text-primary-600 dark:text-primary-400">
                  +1 Año
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  {t('Experiencia')}
                </div>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg"
              >
                <div className="text-3xl font-bold text-primary-600 dark:text-primary-400">
                  {userConfig.projects.length}+
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  {t('Proyectos')}
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {highlights.map((highlight, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
                className="card p-6 flex items-start space-x-4"
              >
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center">
                    <highlight.icon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                  </div>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    {highlight.title}
                  </h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    {highlight.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
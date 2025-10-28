import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Twitter, Globe, Heart } from 'lucide-react';
import { useLanguage } from '../contexts';
import { userConfig } from '../config/userConfig';

const Footer: React.FC = () => {
  const { t } = useLanguage();

  const socialIcons = {
    github: Github,
    linkedin: Linkedin,
    twitter: Twitter,
    website: Globe,
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
      <div className="container-max section-padding">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo y descripción */}
          <div className="space-y-4">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-2xl font-bold text-primary-600 dark:text-primary-400 cursor-pointer"
              onClick={scrollToTop}
            >
              {userConfig.personal.name}
            </motion.div>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              {userConfig.personal.title}
            </p>
            <p className="text-gray-500 dark:text-gray-500 text-xs max-w-md">
              {userConfig.personal.bio.substring(0, 120)}...
            </p>
          </div>

          {/* Enlaces rápidos */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              Enlaces Rápidos
            </h3>
            <div className="space-y-2">
              {[
                { key: 'about', href: '#about' },
                { key: 'skills', href: '#skills' },
                { key: 'experience', href: '#experience' },
                { key: 'projects', href: '#projects' },
                { key: 'contact', href: '#contact' },
              ].map((item) => (
                <motion.button
                  key={item.key}
                  whileHover={{ x: 5 }}
                  onClick={() => {
                    const element = document.querySelector(item.href);
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="block text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200 text-sm"
                >
                  {t(`nav.${item.key}`)}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Redes sociales y contacto */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              Contacta Conmigo
            </h3>
            <div className="flex space-x-4">
              {Object.entries(userConfig.personal.socialLinks).map(([platform, url]) => {
                if (!url) return null;
                const IconComponent = socialIcons[platform as keyof typeof socialIcons];
                if (!IconComponent) return null;

                return (
                  <motion.a
                    key={platform}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-2 rounded-lg bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-primary-100 dark:hover:bg-primary-900 hover:text-primary-600 dark:hover:text-primary-400 transition-all duration-200"
                  >
                    <IconComponent size={20} />
                  </motion.a>
                );
              })}
            </div>
            <div className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
              <p>{userConfig.personal.email}</p>
              <p>{userConfig.personal.location}</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
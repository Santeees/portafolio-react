import React from 'react';
import { ThemeProvider, LanguageProvider, ChatProvider } from './contexts';
import { Layout, Chatbot } from './components';
import { Hero, About, Skills, Experience, Projects, Contact } from './components/sections';

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <ChatProvider>
          <Layout>
            <Hero />
            <About />
            <Skills />
            <Experience />
            <Projects />
            <Contact />
            <Chatbot />
          </Layout>
        </ChatProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;

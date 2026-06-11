import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Clients from './components/Clients';
import Articles from './components/Articles';
import Events from './components/Events';
import ContactFooter from './components/ContactFooter';
import LoadingScreen from './components/LoadingScreen';
import AboutUs from './components/AboutUs';
import Projects from './components/Projects';
import Gallery from './components/Gallery';
import SocialMediaContent from './components/SocialMediaContent';
import ProjectDetail from './components/ProjectDetail';
import { Language } from './types';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [activePage, setActivePage] = useState('home');
  const [language, setLanguage] = useState<Language>('ID');
  const [selectedItem, setSelectedItem] = useState<any>(null);

  useEffect(() => {
    // If loading finishes, we ensure content is visible
    if (!isLoading) {
      window.scrollTo(0, 0);
    }
  }, [isLoading]);

  const handleNavigation = (pageId: string) => {
    // Update active page first
    setActivePage(pageId);
    setSelectedItem(null); // Reset selected item on navigation
    
    // Scroll handling
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleItemClick = (item: any) => {
    setSelectedItem(item);
    setActivePage('project_detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Loading Screen Overlay */}
      {isLoading && (
        <LoadingScreen onComplete={() => setIsLoading(false)} />
      )}

      {/* Main Website Content */}
      <div className={`min-h-screen bg-white font-sans transition-opacity duration-1000 ${isLoading ? 'opacity-0' : 'opacity-100'}`}>
        <Navbar 
          currentPage={activePage} 
          onNavigate={handleNavigation} 
          language={language}
          setLanguage={setLanguage}
        />
        
        <main>
          {activePage === 'home' ? (
            <>
              <Hero language={language} />
              <Services language={language} />
              <Clients language={language} />
              <Articles language={language} />
              <Events language={language} />
            </>
          ) : activePage === 'about' ? (
            <AboutUs language={language} />
          ) : activePage === 'program' ? (
            <Projects language={language} onItemClick={handleItemClick} />
          ) : activePage === 'gallery' ? (
            <Gallery language={language} onItemClick={handleItemClick} />
          ) : activePage === 'project_detail' && selectedItem ? (
            <ProjectDetail language={language} item={selectedItem} />
          ) : activePage === 'article' ? (
            <SocialMediaContent language={language} pageType="article" />
          ) : activePage === 'epaper' ? (
            <SocialMediaContent language={language} pageType="epaper" />
          ) : activePage === 'event' ? (
            <SocialMediaContent language={language} pageType="event" />
          ) : activePage === 'content' ? (
            <SocialMediaContent language={language} pageType="content" />
          ) : null}
        </main>
        
        {/* Footer always visible */}
        <ContactFooter 
          language={language} 
          showMap={activePage === 'home'}
          onNavigate={handleNavigation}
        />
      </div>
    </>
  );
}

export default App;
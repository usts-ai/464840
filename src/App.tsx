import React, { useEffect } from 'react';
import './App.css';
import HomePage from './pages/HomePage';

function App() {
  // Ajout du CDN Tailwind CSS lors du montage du composant
  useEffect(() => {
    // Vérifier si le lien Tailwind CSS existe déjà
    const existingLink = document.getElementById('tailwind-css');
    
    if (!existingLink) {
      const tailwindLink = document.createElement('link');
      tailwindLink.id = 'tailwind-css';
      tailwindLink.rel = 'stylesheet';
      tailwindLink.href = 'https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css';
      document.head.appendChild(tailwindLink);
    }
    
    return () => {
      // Nettoyer le lien si le composant est démonté
      const link = document.getElementById('tailwind-css');
      if (link) {
        document.head.removeChild(link);
      }
    };
  }, []);

  return (
    <div className="App">
      <HomePage />
    </div>
  );
}

export default App;

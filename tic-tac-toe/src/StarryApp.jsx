// src/StarryApp.jsx
import { useEffect } from 'react';
import StarryGame from './components/StarryGame';

function StarryApp({ onThemeSwitch }) {
  useEffect(() => {
    // Add starry class to body
    document.body.classList.add('starry');
    
    return () => {
      // Cleanup when component unmounts
      document.body.classList.remove('starry');
    };
  }, []);

  return <StarryGame onThemeSwitch={onThemeSwitch} />;
}

export default StarryApp;

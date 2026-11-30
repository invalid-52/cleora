import React, { useEffect, useRef } from 'react';
import { Header } from './components/Header';
import { Workspace } from './components/Workspace';
import { Footer } from './components/Footer';
import './styles.css';

export default function App() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Throttle mouse move for performance
    let ticking = false;

    const handleMouseMove = (e) => {
      if (!ticking) {
        requestAnimationFrame(() => {
          // Calculate percentage position
          const x = (e.clientX / window.innerWidth) * 100;
          const y = (e.clientY / window.innerHeight) * 100;
          
          container.style.setProperty('--mouse-x', `${x}%`);
          container.style.setProperty('--mouse-y', `${y}%`);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="app-container" ref={containerRef}>
      <div className="ambient-background">
        <div className="ambient-light light-1-indigo"></div>
        <div className="ambient-light light-2-violet"></div>
        <div className="ambient-light light-3-cyan"></div>
        <div className="ambient-light light-4-blue"></div>
        <div className="ambient-pointer-light"></div>
        <div className="ambient-texture"></div>
      </div>
      
      <Header />
      <Workspace />
      <Footer />
    </div>
  );
}

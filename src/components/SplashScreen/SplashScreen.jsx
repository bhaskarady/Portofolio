import React, { useEffect, useState } from 'react';
import { Code, User, Globe } from 'lucide-react';
import './SplashScreen.css';

const SplashScreen = ({ onFinish }) => {
  const [isVisible, setIsVisible] = useState(true);
  const [isSlidingUp, setIsSlidingUp] = useState(false);

  useEffect(() => {
    // Show splash screen for 2.5 seconds, then start slide up
    const slideTimer = setTimeout(() => {
      setIsSlidingUp(true);
    }, 2500);

    // After slide up transition (0.8s), unmount the component
    const removeTimer = setTimeout(() => {
      setIsVisible(false);
      onFinish();
    }, 3300);

    return () => {
      clearTimeout(slideTimer);
      clearTimeout(removeTimer);
    };
  }, [onFinish]);

  if (!isVisible) return null;

  return (
    <div className={`splash-screen ${isSlidingUp ? 'slide-up' : ''}`}>
      <div className="splash-content">
        <div className="icons-container">
          <div className="icon-circle">
            <Code size={18} color="#fff" />
          </div>
          <div className="icon-circle">
            <User size={18} color="#fff" />
          </div>
          <div className="icon-circle">
            <Globe size={18} color="#fff" />
          </div>
        </div>
        
        <h1 className="splash-title">
          Welcome to my<br />
          Portfolio Website
        </h1>
        
        <div className="splash-url">
          www.dimas.vercel.app
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;

import React, { useState, useEffect } from 'react';
import './VisitorCounter.css';

const VisitorCounter = () => {
  const [visitorCount, setVisitorCount] = useState(() => {
    const savedCount = localStorage.getItem('visitorCount');
    return savedCount ? parseInt(savedCount) : 0;
  });

  useEffect(() => {
    const generateDeviceId = () => {
      const nav = window.navigator;
      const screen = window.screen;
      const deviceInfo = {
        userAgent: nav.userAgent,
        language: nav.language,
        platform: nav.platform,
        screenWidth: screen.width,
        screenHeight: screen.height,
        pixelRatio: window.devicePixelRatio,
        timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone
      };
      return btoa(JSON.stringify(deviceInfo));
    };

    const deviceId = generateDeviceId();
    const visitedDevices = JSON.parse(localStorage.getItem('visitedDevices') || '[]');
    
    if (!visitedDevices.includes(deviceId)) {
      // This is a new device
      const newCount = visitorCount + 1;
      setVisitorCount(newCount);
      localStorage.setItem('visitorCount', newCount.toString());
      
      // Add this device to the visited devices list
      visitedDevices.push(deviceId);
      localStorage.setItem('visitedDevices', JSON.stringify(visitedDevices));
    }
  }, [visitorCount]);

  return (
    <div className="visitor-counter">
      <div className="visitor-badge" title={`${visitorCount.toLocaleString()} total visitors`}>
        <i className="fas fa-chart-line"></i>
        <span className="visitor-label">Visitors Count</span>
        <span className="visitor-count" role="status" aria-live="polite">
          {String(visitorCount).padStart(5, '0')}
        </span>
        
      </div>
    </div>
  );
};

export default VisitorCounter;

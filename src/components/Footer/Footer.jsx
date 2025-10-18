import React from 'react';
import './Footer.css';
import VisitorCounter from './VisitorCounter';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <VisitorCounter />
            <p className="footer-description">
              <font color="white"><p>Sri Vasavi © 2025 ICADISSE |  All rights reserved | Design by
                    Atri Datta Lanka,CSE Dept.</p></font>
            </p>
          </div>
          
         
          
         
          
         
        </div>
        
        
      </div>
    </footer>
  );
};

export default Footer;
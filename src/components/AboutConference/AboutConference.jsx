import React, { useEffect, useState } from 'react';
import './AboutConference.css';

const AboutConference = () => {
  const [activeTab, setActiveTab] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['objectives', 'scope', 'highlights', 'details'];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const bottom = top + element.offsetHeight;
          
          if (scrollPos >= top && scrollPos <= bottom) {
            setActiveTab(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleTabClick = (e, sectionId) => {
    e.preventDefault();
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 120;
      const elementPosition = element.offsetTop;
      const offsetPosition = elementPosition - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };
  return (
    <section className="about-conference-section" id="about">
      
      {/* Header with Committees Style */}
      <div className="about-conference-header">
        <h1 className="committees-title">About ICADISSE 2K25</h1>
        <div className="committees-underline"></div>
      </div>
      
      <div className="about-conference-content">
        <div className="about-conference-container">
          {/* Conference Highlights */}
          
          
          {/* Conference Details */}
          <div id="details" className="row abbot-main">
            <div className="col-lg-6 about-text-grid">
              <p className="mt-3 about-description">
                <b>International Conference on “AI-Driven Innovations for 
Smart and Sustainable Engineering (ICADISSE 2025)” 
The objective of the International Conference on AI-Driven 
Innovations for Smart and Sustainable Engineering 
(ICADISSE 2025)</b> is to provide a global platform for cutting
edge, multi-disciplinary research in Artificial Intelligence (AI) 
and its applications towards building intelligent, sustainable, 
and future-ready engineering systems. The conference is 
scheduled to be held on <b>December 12<sup>th</sup> & 13<sup>th</sup>, 2025, at Sri 
Vasavi Engineering College, Pedatadepalli, Andhra 
Pradesh, India. </b></p>
<p className="mt-3 about-description">
ICADISSE 2025 aims to bring together leading researchers, 
academicians, industry experts, and practitioners from across 
the world to share knowledge, exchange ideas, and foster 
collaboration in AI-driven approaches for <b>smart computing, 
sustainable infrastructure, advanced communication, 
energy-efficient systems, and intelligent automation. </b>
</p>
<p className="mt-3 about-description">
The conference emphasizes: <br/>
<b>AI for Smart Engineering:</b> Leveraging AI in computer 
science, electronics, communication, and electrical systems. <br />
<b>Sustainable Development Goals (SDGs):</b> AI-driven 
innovations for energy, environment, healthcare, and 
agriculture. <br/>
<b>Interdisciplinary Research:</b> Bridging computer science, 
electronics, electrical, and allied engineering domains. <br/>
<b>Academia–Industry Collaboration:</b> Engaging researchers 
and industry professionals to explore innovative, real-world 
AI applications. 
</p>
<p className="mt-3 about-description">
This conference will serve as a catalyst for creating new 
trends, solving complex challenges, and accelerating the 
adoption of AI for engineering solutions that are both 
smart and sustainable. 
              </p>
            </div>
            
          </div>

          {/* Conference Objectives */}
          <div id="objectives" className="row conference-objectives py-5">
            <div className="col-lg-8 mx-auto">
              <div className="objectives-container">
                <h3 className="objectives-title">Conference Objectives</h3>
                <div className="objectives-list">
                  <div className="objective-item">
                    <span className="objective-number">01</span>
                    <div className="objective-content">
                      <h4>Knowledge Sharing</h4>
                      <p>Provide a platform for researchers to share their latest findings and innovations in data engineering and communication technology.</p>
                    </div>
                  </div>
                  
                  <div className="objective-item">
                    <span className="objective-number">02</span>
                    <div className="objective-content">
                      <h4>Interdisciplinary Collaboration</h4>
                      <p>Foster collaboration between different engineering disciplines including CSE, ECE, and EEE departments.</p>
                    </div>
                  </div>
                  
                  <div className="objective-item">
                    <span className="objective-number">03</span>
                    <div className="objective-content">
                      <h4>Industry Integration</h4>
                      <p>Bridge the gap between academic research and industry applications in emerging technologies.</p>
                    </div>
                  </div>
                  
                  <div className="objective-item">
                    <span className="objective-number">04</span>
                    <div className="objective-content">
                      <h4>Future Technologies</h4>
                      <p>Explore and discuss the future trends and developments in data engineering and communication systems.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Conference Scope */}
          <div id="scope" className="row conference-scope py-5">
            <div className="col-12">
              <div className="scope-container">
                <h3 className="scope-title">Conference Scope</h3>
                <div className="row">
                  <div className="col-md-4">
                    <div className="scope-category">
                      <h4 className="category-title">Computer Science & Engineering</h4>
                      <ul className="scope-list">
                        <li>Data Engineering and Analytics</li>
                        <li>Machine Learning and AI</li>
                        <li>Software Engineering</li>
                        <li>Database Management Systems</li>
                        <li>Cloud Computing</li>
                      </ul>
                    </div>
                  </div>
                  
                  <div className="col-md-4">
                    <div className="scope-category">
                      <h4 className="category-title">Electronics & Communication</h4>
                      <ul className="scope-list">
                        <li>5G and Wireless Communications</li>
                        <li>Signal Processing</li>
                        <li>IoT and Sensor Networks</li>
                        <li>VLSI Design</li>
                        <li>Embedded Systems</li>
                      </ul>
                    </div>
                  </div>
                  
                  <div className="col-md-4">
                    <div className="scope-category">
                      <h4 className="category-title">Electrical & Electronics</h4>
                      <ul className="scope-list">
                        <li>Power Systems</li>
                        <li>Renewable Energy</li>
                        <li>Smart Grid Technology</li>
                        <li>Control Systems</li>
                        <li>Power Electronics</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutConference;
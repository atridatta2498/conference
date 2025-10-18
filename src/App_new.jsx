import React, { useEffect, useState, useCallback } from 'react';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Committees from './components/Committees/Committees';
import './App.css';

const App = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [isLoading, setIsLoading] = useState(false);

  const handleNavigation = useCallback((page) => {
    setIsLoading(true);
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => setIsLoading(false), 300);
  }, []);

  useEffect(() => {
    const initializeSlideshow = () => {
      const slides = document.querySelectorAll('.slide');
      if (slides.length === 0) return;
      
      let currentSlide = 0;
      
      const showSlide = (index) => {
        slides.forEach((slide, i) => {
          slide.classList.toggle('active', i === index);
        });
      };
      
      const nextSlide = () => {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
      };
      
      const slideInterval = setInterval(nextSlide, 6000);
      return () => clearInterval(slideInterval);
    };

    const timer = setTimeout(initializeSlideshow, 100);
    return () => clearTimeout(timer);
  }, [currentPage]);

  const renderPage = () => {
    switch(currentPage) {
      case 'committees':
        return <Committees />;
      case 'home':
      default:
        return (
          <>
            {/* Hero Section */}
            <section 
              id="hero" 
              className="hero d-flex align-items-center justify-content-center zs-enabled overlay-dots"
            >
              <div className="hero-slideshow">
                <div className="slide active" style={{backgroundImage: "url('https://images.unsplash.com/photo-1488229297570-58520851e868?ixlib=rb-4.0.3&auto=format&fit=crop&w=2338&q=80')"}}></div>
                <div className="slide" style={{backgroundImage: "url('https://images.unsplash.com/photo-1544725121-be3bf52e2dc8?ixlib=rb-4.0.3&auto=format&fit=crop&w=2334&q=80')"}}></div>
                <div className="slide" style={{backgroundImage: "url('https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2344&q=80')"}}></div>
                <div className="slide" style={{backgroundImage: "url('https://cdn.pixabay.com/photo/2018/01/17/04/14/industry-3087393_1280.jpg')"}}></div>
                <div className="slide" style={{backgroundImage: "url('https://images.unsplash.com/photo-1502945015378-0e284ca1a5be?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80')"}}></div>
              </div>
              <div className="hero-overlay"></div>
              
              <div className="container" style={{width: '100%'}}>
                <div className="row justify-content-center">
                  <div className="p-3 mb-5 bg-transparent rounded">
                    <h1>
                      <br/>
                      <span className="span_international">
                        <b>2<sup>nd</sup></b> INTERNATIONAL CONFERENCE
                      </span>
                      <br/>
                      <span style={{color: 'cornsilk', fontSize: '2rem'}}>
                        on Algorithms and Computational Theory for Engineering Applications
                      </span>
                    </h1>
                    <h3 className="span_international" style={{textAlign: 'center', color: '#ffc451'}}>
                      ( ICACTEA 2025 )
                    </h3>
                    <h3 className="span_international" style={{textAlign: 'center', color: '#ff006a'}}>
                      <b>Hybrid-Mode</b>
                    </h3>
                    <div className="mt-5">
                      <h3 style={{fontSize: '2rem'}}>
                        <span style={{color: '#ffc451'}}>4<sup>th</sup></span> & 
                        <span style={{color: '#ffc451'}}>5<sup>th</sup></span> April, 2025
                      </h3>
                      <h4 style={{color: 'cornsilk', margin: '1rem 0'}}>
                        <strong>📍 Venue:</strong> Aditya University, Surampalem, AP, India
                      </h4>
                      <h3>
                        <span style={{fontSize: '19px', color: 'cornsilk'}}>
                          <b><em>Organized by </em></b>
                        </span>
                      </h3>
                      <h3>Department of Computer Science and Engineering</h3>
                      <h3><b>Aditya University, Surampalem</b></h3>
                    </div>
                    <div className="hero-buttons">
                      <button className="btn-download">
                        📄 Download Brochure
                      </button>
                      <button className="btn-register-hero">
                        🎯 Register Now
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            
            {/* About Conference Section */}
            
            
            {/* Important Dates Section */}
            <section id="dates" className="important-dates">
              <div className="dates-container">
                <h2 className="section-title">Important Dates</h2>
                <div className="dates-table-container">
                  <table className="dates-table">
                    <thead>
                      <tr>
                        <th>Event</th>
                        <th>Date</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>📝 Call for Papers Opens</td>
                        <td>May 1, 2025</td>
                        <td><span className="status-completed">✅ Active</span></td>
                      </tr>
                      <tr>
                        <td>📋 Abstract Submission Deadline</td>
                        <td>October 5, 2025</td>
                        <td><span className="status-upcoming">⏳ Upcoming</span></td>
                      </tr>
                      <tr className="extended-row">
                        <td>📄 Full Paper Submission</td>
                        <td><del>January 31, 2025</del><br/><strong>February 8, 2025</strong></td>
                        <td><span className="status-extended">🔄 Extended</span></td>
                      </tr>
                      <tr>
                        <td>📧 Acceptance Notification</td>
                        <td>February 28, 2025</td>
                        <td><span className="status-upcoming">⏳ Upcoming</span></td>
                      </tr>
                      <tr>
                        <td>💰 Early Bird Registration</td>
                        <td>March 15, 2025</td>
                        <td><span className="status-upcoming">⏳ Upcoming</span></td>
                      </tr>
                      <tr>
                        <td>✅ Final Registration</td>
                        <td>March 25, 2025</td>
                        <td><span className="status-upcoming">⏳ Upcoming</span></td>
                      </tr>
                      <tr className="conference-row">
                        <td>🎉 Conference Dates</td>
                        <td><strong>April 4-5, 2025</strong></td>
                        <td><span className="status-conference">🎯 Main Event</span></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            {/* Call for Papers */}
            <section id="callforpapers" className="conference-tracks">
              <div className="tracks-container">
                <h2 className="section-title">Call for Papers - Research Tracks</h2>
                <div className="tracks-intro">
                  <p>ICACTEA 2025 invites original research contributions in the following areas:</p>
                </div>
                <div className="tracks-grid">
                  <div className="track-card">
                    <div className="track-icon">🧮</div>
                    <h3 className="track-title">Algorithms & Computational Theory</h3>
                    <ul className="track-topics">
                      <li>Algorithm Design & Analysis</li>
                      <li>Computational Complexity</li>
                      <li>Approximation Algorithms</li>
                      <li>Parallel & Distributed Algorithms</li>
                    </ul>
                  </div>
                  
                  <div className="track-card">
                    <div className="track-icon">🤖</div>
                    <h3 className="track-title">Machine Learning & AI</h3>
                    <ul className="track-topics">
                      <li>Deep Learning & Neural Networks</li>
                      <li>Computer Vision & NLP</li>
                      <li>Reinforcement Learning</li>
                      <li>AI for Engineering Applications</li>
                    </ul>
                  </div>
                  
                  <div className="track-card">
                    <div className="track-icon">📊</div>
                    <h3 className="track-title">Data Science & Analytics</h3>
                    <ul className="track-topics">
                      <li>Big Data Processing</li>
                      <li>Data Mining Techniques</li>
                      <li>Statistical Analysis</li>
                      <li>Predictive Modeling</li>
                    </ul>
                  </div>
                  
                  <div className="track-card">
                    <div className="track-icon">⚙️</div>
                    <h3 className="track-title">Engineering Applications</h3>
                    <ul className="track-topics">
                      <li>IoT & Smart Systems</li>
                      <li>Optimization Techniques</li>
                      <li>Robotics & Automation</li>
                      <li>Cybersecurity</li>
                    </ul>
                  </div>
                </div>
                <div className="submission-guidelines">
                  <h3>📋 Submission Guidelines</h3>
                  <div className="guidelines-grid">
                    <div className="guideline-item">
                      <strong>Paper Length:</strong> 6-8 pages (IEEE format)
                    </div>
                    <div className="guideline-item">
                      <strong>Language:</strong> English only
                    </div>
                    <div className="guideline-item">
                      <strong>Review Process:</strong> Double-blind peer review
                    </div>
                    <div className="guideline-item">
                      <strong>Publication:</strong> Scopus & Web of Science indexed
                    </div>
                  </div>
                </div>
              </div>
            </section>
            
          </>
        );
    }
  };

  return (
    <div className="app">
      <Header onNavigate={handleNavigation} currentPage={currentPage} />
      
      {isLoading && (
        <div className="loading-overlay">
          <div className="loading-spinner">Loading...</div>
        </div>
      )}
      
      <main className="main-content">
        {renderPage()}
      </main>
      
      <Footer />
    </div>
  );
};

export default App;
import React, { useEffect, useState } from 'react';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Committees from './components/Committees/Committees';
import CallForPapersPage from './pages/CallForPapersPage';
import SubmissionsPage from './pages/SubmissionsPage';
import ContactPage from './pages/ContactPage';
import AboutConferencePage from './pages/AboutConferencePage';
import SpeakersPage from './pages/SpeakersPage';
import PublicationsPage from './pages/PublicationsPage';
import './App.css';

<link rel="shortcut icon" href="image/favicon.png" type="image/x-icon"></link>
const App = () => {
  const [currentPage, setCurrentPage] = useState('home');

  const handleNavigation = (page) => {
    setCurrentPage(page);
  };

  useEffect(() => {
    // Initialize slideshow
    const slides = document.querySelectorAll('.slide');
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
    
    // Auto-advance slides - increased to 6 seconds to allow zoom effect to complete
    const slideInterval = setInterval(nextSlide, 6000);
    
    // Cleanup
    return () => clearInterval(slideInterval);
  }, []);

  const renderPage = () => {
    switch(currentPage) {
      case 'committees':
        return <Committees />;
      case 'callforpapers':
        return <CallForPapersPage />;
      case 'submissions':
        return <SubmissionsPage />;
      case 'contact':
        return <ContactPage />;
      case 'aboutconference':
        return <AboutConferencePage />;
      case 'speakers':
        return <SpeakersPage />;
      case 'publications':
        return <PublicationsPage />;
      case 'home':
      default:
        return (
          <>
        {/* Hero Section - ICACTEA Style */}
        <section 
          id="hero" 
          className="hero d-flex align-items-center justify-content-center zs-enabled overlay-dots"
          data-zs-src={JSON.stringify([
            "https://images.unsplash.com/photo-1488229297570-58520851e868?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2338&q=80",
            "https://images.unsplash.com/photo-1544725121-be3bf52e2dc8?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2334&q=80",
            "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2344&q=80",
            "https://cdn.pixabay.com/photo/2018/01/17/04/14/industry-3087393_1280.jpg",
            "https://images.unsplash.com/photo-1502945015378-0e284ca1a5be?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2340&q=80",
            "https://cdn.pixabay.com/photo/2018/05/27/15/28/technology-3433708_1280.jpg",
            "https://cdn.pixabay.com/photo/2014/02/13/07/28/security-265130_1280.jpg"
          ])}
          data-zs-autoplay="true" 
          data-zs-bullets="false"
        >
          <div className="hero-slideshow">
            <div className="slide active" style={{backgroundImage: "url('https://images.unsplash.com/photo-1488229297570-58520851e868?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2338&q=80')"}}></div>
            <div className="slide" style={{backgroundImage: "url('https://images.unsplash.com/photo-1544725121-be3bf52e2dc8?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2334&q=80')"}}></div>
            <div className="slide" style={{backgroundImage: "url('https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2344&q=80')"}}></div>
            <div className="slide" style={{backgroundImage: "url('https://cdn.pixabay.com/photo/2018/01/17/04/14/industry-3087393_1280.jpg')"}}></div>
            <div className="slide" style={{backgroundImage: "url('https://images.unsplash.com/photo-1502945015378-0e284ca1a5be?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2340&q=80')"}}></div>
            <div className="slide" style={{backgroundImage: "url('https://cdn.pixabay.com/photo/2018/05/27/15/28/technology-3433708_1280.jpg')"}}></div>
            <div className="slide" style={{backgroundImage: "url('https://cdn.pixabay.com/photo/2014/02/13/07/28/security-265130_1280.jpg')"}}></div>
          </div>
          <div id="particles-js"></div>
          <div className="hero-overlay"></div>
          
          <div className="container" data-aos="fade-up" style={{width: '100%'}}>
            <div className="row justify-content-center" data-aos-delay="150">
              <div className="p-3 mb-5 bg-transparent rounded">
                <h1>
                  <br/>
                  <span className="span_international">
                    INTERNATIONAL CONFERENCE
                  </span>
                  <br/>
                  <span style={{color: 'cornsilk', fontSize: '2rem'}}>
                    on AI-Driven Innovations for Smart and Sustainable Engineering 
                  </span>
                </h1>
                <h3 className="span_international" style={{textAlign: 'center', color: '#ffc451'}}>
                  (ICADISSE 2025)
                </h3>
                
                <div className="mt-5">
                  <h3 style={{fontSize: '2rem'}}>
                    <span style={{color: '#ffc451'}}>12<sup>th</sup></span> &  
                    <span style={{color: '#ffc451'}}>13<sup>th</sup></span>  December, 2025
                  </h3>
                  
                  <div className="college-logo-container">
                    <img 
                      src="./images/club.jpg" 
                      alt="Sri Vasavi Engineering College Logo" 
                      className="college-logo"
                    />
                  </div>
                  
                  <h3>
                    <span style={{fontSize: '16px', color: 'cornsilk'}}>
                      <b><em>Organized by </em></b>
                    </span>
                  </h3>
                 
                  <h3><b>Sri Vasavi Engineering College, Pedatadepalli </b></h3>
                </div>
                <div className="hero-buttons">
                  <a className="btn-download" href="/Brochure.pdf" download>📄 Brochure</a>
                  <button className="btn-register-hero">Register Now</button>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        
        {/* About the University Section */}
        <section id="university" className="university-section">
          <div className="container">
            <h2 className="section-title">ABOUT THE COLLEGE</h2>
            <div className="university-content">
              <p>
                Sri Vasavi Engineering College stands as a beacon of academic excellence and innovation in the field of engineering education. Nestled in a serene environment, the college is committed to nurturing future leaders who are equipped with both technical prowess and a strong ethical foundation. With a distinguished faculty, state-of-the-art infrastructure, and a dynamic curriculum that aligns with industry trends, Sri Vasavi Engineering College provides a conducive learning environment for students to explore, innovate, and excel. The institution's unwavering dedication to fostering holistic development, coupled with a focus on research and industry collaboration, ensures that graduates are well-prepared to meet the challenges of the ever-evolving global landscape. As a hub of intellectual curiosity and cutting-edge technology, Sri Vasavi Engineering College is poised to shape the future of engineering education and produce graduates who will make significant contributions to society.
              </p>
            </div>
          </div>
        </section>

        {/* Paper Submission Guidelines */}
        <section id="guidelines" className="submission-guidelines">
          <div className="guidelines-container">
            <h2 className="section-title">Paper Submission Guidelines</h2>
            <div className="guidelines-content">
              <div className="guideline-item">
                <div className="guideline-icon">📄</div>
                <p>Authors are invited to submit original and unpublished research papers.</p>
              </div>
              <div className="guideline-item">
                <div className="guideline-icon">📚</div>
                <p>Papers must be prepared in <strong>Springer LNNS (Lecture Notes in Networks and Systems)</strong> format.</p>
              </div>
              <div className="guideline-item">
                <div className="guideline-icon">👥</div>
                <p>All submissions will undergo a <strong>double-blind peer review</strong> process.</p>
              </div>
              <div className="guideline-item">
                <div className="guideline-icon">🏆</div>
                <p>Accepted and presented papers will be published in <strong>Springer LNNS Series (Scopus-indexed)</strong>.</p>
              </div>
              <div className="guideline-item">
                <div className="guideline-icon">📏</div>
                <p><strong>Paper Length:</strong> 8–12 pages</p>
              </div>
              <div className="guideline-item">
                <div className="guideline-icon">🔗</div>
                <p><strong>Submission Link:</strong> [EasyChair / Conference Portal – to be updated]</p>
              </div>
              <div className="guideline-item">
                <div className="guideline-icon">📧</div>
                <p><strong>Queries:</strong> <a href="mailto:icadisse2025@svec.ac.in" className="email-link">icadisse2025@svec.ac.in</a></p>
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
      
      <main className="main-content">
        {renderPage()}
      </main>
      
      <Footer />
    </div>
  );
};

export default App;
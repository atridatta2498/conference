import React from 'react';
import './CallForPapers.css';

const CallForPapers = () => {
  return (
    <section className="call-for-papers-section" id="call-for-papers">
      <div className="cfp-header">
        <h1 className="cfp-title">Call for Papers</h1>
        <div className="cfp-underline"></div>
      </div>
      
      <div className="cfp-content">
        <div className="cfp-container">
          <p className="call-description" align="justify">
            Prospective authors from academia as well as industry are invited to submit their full papers in <strong>AICTE sponsored National Conference on AI-Driven Innovations for Smart and Sustainable Engineering ICADISSE-2025</strong> which have not been yet submitted/published and that illustrate research, surveying works, and industrial application in all disciplines of Engineering broad areas.
          </p>

          <div className="tracks-container">
            {/* Track 1 */}
            <div className="track">
              <h3>Track 1: AI in Computer Science and Smart Computing</h3>
              <ul className="topics-list">
                <li className="topic-item">AI, Machine Learning, and Deep Learning</li>
                <li className="topic-item">Natural Language Processing and Generative AI</li>
                <li className="topic-item">Computer Vision and Pattern Recognition</li>
                <li className="topic-item">Edge AI, Federated Learning, and Cloud AI</li>
                <li className="topic-item">Cybersecurity and Privacy-Preserving AI</li>
              </ul>
            </div>

            {/* Track 2 */}
            <div className="track">
              <h3>Track 2: AI in Electronics and Communication</h3>
              <ul className="topics-list">
                <li className="topic-item">AI for IoT and Wireless Communication</li>
                <li className="topic-item">Intelligent Signal and Image Processing</li>
                <li className="topic-item">AI in 5G/6G and Next-Gen Networks</li>
                <li className="topic-item">Smart Sensors, VLSI, and Embedded Systems</li>
                <li className="topic-item">AI for Autonomous and Robotic Systems</li>
              </ul>
            </div>

            {/* Track 3 */}
            <div className="track">
              <h3>Track 3: AI in Electrical and Mechanical Systems</h3>
              <ul className="topics-list">
                <li className="topic-item">Smart Grids and Renewable Energy Systems</li>
                <li className="topic-item">AI in Control Systems and Power Electronics</li>
                <li className="topic-item">AI in Sustainable Manufacturing</li>
                <li className="topic-item">Predictive Maintenance and Digital Twins</li>
                <li className="topic-item">Energy-Efficient AI Hardware</li>
              </ul>
            </div>

            {/* Track 4 */}
            <div className="track">
              <h3>Track 4: AI for Sustainable Development & Interdisciplinary Domains</h3>
              <ul className="topics-list">
                <li className="topic-item">AI in Healthcare and Bioinformatics</li>
                <li className="topic-item">AI for Agriculture, Food Security & Precision Farming</li>
                <li className="topic-item">AI in Civil Engineering & Smart Cities</li>
                <li className="topic-item">AI for Climate Change, Environment & Water Resources</li>
                <li className="topic-item">AI for Education, Business, and Management</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallForPapers;

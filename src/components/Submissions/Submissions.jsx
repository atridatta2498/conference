import React from 'react';
import './Submissions.css';

const Submissions = () => {
  return (
    <section className="submissions-section" id="submissions">
      <div className="submissions-header">
        <h1 className="submissions-title">Paper Submission Guidelines</h1>
        <div className="submissions-underline"></div>
      </div>
      
      <div className="submissions-content">
        <div className="submissions-container">
        
        <div className="submissions-content">
          <div className="submission-overview">
            <h3 className="subsection-title">Submission Overview</h3>
            <p className="submission-description" textAlign="justify">
             All papers must be original and not simultaneously submitted to another journal or conference. All the manuscript should be submitted using Double Column IEEE format. Authors should ensure that the similarity score of their research paper is not above 25 %. Manuscripts having similarity score more than 25 % shall not be processed
            </p>
          </div>

          <div className="submission-guidelines">
            <div className="guideline-card">
              <h4 className="guideline-title">📄 Paper Format</h4>
              <ul className="guideline-list">
                <li>Papers must be written in English</li>
                <li>Maximum 6-8 pages for full papers</li>
                <li>Maximum 4 pages for short papers</li>
                <li>Use IEEE conference template format</li>
                <li>Font: Times New Roman, 10pt</li>
                <li>Single column format for initial submission</li>
              </ul>
            </div>

            <div className="guideline-card">
              <h4 className="guideline-title">📝 Submission Process</h4>
              <ul className="guideline-list">
                <li>Submit via EasyChair submission system</li>
                <li>Include author information and affiliations</li>
                <li>Provide abstract (150-250 words)</li>
                <li>Include 4-6 keywords</li>
                <li>Upload paper in PDF format only</li>
                <li>Ensure all figures and tables are clearly readable</li>
              </ul>
            </div>

            <div className="guideline-card">
              <h4 className="guideline-title">🔍 Review Process</h4>
              <ul className="guideline-list">
                <li>Double-blind peer review process</li>
                <li>Minimum 3 reviewers per paper</li>
                <li>Review based on originality, technical quality, and relevance</li>
                <li>Authors will be notified of acceptance/rejection</li>
                <li>Accepted papers require camera-ready submission</li>
                <li>At least one author must register for the conference</li>
              </ul>
            </div>

            <div className="guideline-card">
              <h4 className="guideline-title">📚 Publication</h4>
              <ul className="guideline-list">
                <li>Accepted papers will be published in conference proceedings</li>
                <li>Proceedings will be indexed by Scopus and Web of Science</li>
                <li>Selected papers may be invited for journal publication</li>
                <li>Copyright transfer form required for publication</li>
                <li>Final camera-ready version due after acceptance</li>
              </ul>
            </div>
          </div>

          <div className="submission-tracks">
            <h3 className="subsection-title">Submission Tracks</h3>
            <div className="tracks-grid">
              <div className="track-item">
                <h4>🤖 Artificial Intelligence & Machine Learning</h4>
                <p>Deep learning, neural networks, AI algorithms, pattern recognition</p>
              </div>
              <div className="track-item">
                <h4>📊 Data Science & Analytics</h4>
                <p>Big data analytics, data mining, business intelligence, visualization</p>
              </div>
              <div className="track-item">
                <h4>🔐 Cybersecurity & Privacy</h4>
                <p>Network security, cryptography, privacy-preserving technologies</p>
              </div>
              <div className="track-item">
                <h4>☁️ Cloud & Distributed Computing</h4>
                <p>Cloud architecture, edge computing, distributed systems, IoT</p>
              </div>
              <div className="track-item">
                <h4>📱 Software Engineering</h4>
                <p>Software architecture, development methodologies, testing, quality assurance</p>
              </div>
              <div className="track-item">
                <h4>🔬 Computational Theory</h4>
                <p>Algorithms, complexity theory, optimization, theoretical computer science</p>
              </div>
            </div>
          </div>

          <div className="submission-important-notes">
            <h3 className="subsection-title">Important Notes</h3>
            <div className="notes-container">
              <div className="note-item warning">
                <h4>⚠️ Plagiarism Policy</h4>
                <p>All submissions will be checked for plagiarism. Papers with significant similarity to previously published work will be rejected.</p>
              </div>
              <div className="note-item info">
                <h4>ℹ️ Registration Requirement</h4>
                <p>At least one author of each accepted paper must register for the conference and present the paper.</p>
              </div>
              <div className="note-item success">
                <h4>✅ Best Paper Award</h4>
                <p>Outstanding papers will be selected for best paper awards in each track category.</p>
              </div>
            </div>
          </div>

         

          <div className="submission-buttons">
            <button className="btn-submit-paper">Submit Paper</button>
            <button className="btn-download-template">Download Template</button>
            <button className="btn-submission-guidelines">Full Guidelines PDF</button>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
};

export default Submissions;
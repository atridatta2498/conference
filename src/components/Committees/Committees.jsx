import React from 'react';
import './Committees.css';

const Committees = () => {
  return (
    
    <section id="committees" className="committees-section">
      <div className="committees-header">
        <h1 className="committees-title">Committees</h1>
        <div className="committees-underline"></div>
      </div>
      
      <div className="committees-content">
        <div className="committees-container">

        {/* Patrons */}
        <div className="committee-group mb-4">
          <h5 className="committee-title">Patrons</h5>
          <ul className="list-group">
            <li className="list-group-item">
              Sri. G. Satyanarayana, <small className="designation president">President</small>
            </li>
            <li className="list-group-item">
              Sri. Ch.V.V. Subba Rao, <small className="designation secretary">Secretary & Correspondent</small>
            </li>
          </ul>
        </div>

        {/* Co-Patron */}
        <div className="committee-group mb-4">
          <h5 className="committee-title">Co-Patron</h5>
          <ul className="list-group">
            <li className="list-group-item">
              Sri. Ch. Apparao, <small className="designation director">Director - Technical</small>
            </li>
          </ul>
        </div>

        {/* Honorary Chair */}
        <div className="committee-group mb-4">
          <h5 className="committee-title">Honorary Chair</h5>
          <ul className="list-group">
            <li className="list-group-item">
              Dr. GVNSR Ratnakara Rao, <small className="designation principal">Principal</small>
            </li>
          </ul>
        </div>

        {/* Conference Chair */}
        <div className="committee-group mb-4">
          <h5 className="committee-title">Conference Chair</h5>
          <ul className="list-group">
            <li className="list-group-item">
              Dr. V.S.Naresh, <small className="designation dean">Dean, Research and Development & Processor, CSE</small>
            </li>
          </ul>
        </div>

        {/* Coordinator */}
        <div className="committee-group mb-4">
          <h5 className="committee-title">Coordinator</h5>
          <ul className="list-group">
            <li className="list-group-item">
              Dr. A.Daveedu Raju, <small className="designation professor">Professor, CSE</small>
            </li>
            <li className="list-group-item">
            Dr. M.Thamarai, <small className="designation professor">Professor, ECE</small>
            </li>
          </ul>
        </div>

        {/* Advisory Committee */}
        <div className="committee-group mb-4">
          <h5 className="committee-title">Advisory Committee</h5>
          <ul className="list-group">
            <li className="list-group-item">Dr. A Chandra Sekhara Rao, IIT Dhanbad, India. <small className="designation associate">Associate Professor</small></li>
            <li className="list-group-item">Dr. Suresh Merugu, University of Southampton, Malaysia (UoSM) <small className="designation assistant">Assistant Professor</small></li>
            <li className="list-group-item">Dr. Sri Phani Krishna Karri, Department of Electrical Engineering, NIT, Andhra Pradesh, India. <small className="designation assistant">Asst. Professor</small></li>
            <li className="list-group-item">Dr. Rajesh Kolluri, Department of Computer Science, IIIT Kanchipuram, India. <small className="designation assistant">Asst. Professor</small></li>
            <li className="list-group-item">Dr. Jaya Prakash Allam, Department of Electrical Communications, Al Ain, Abu Dhabi, UAE. <small className="designation scientist">Research Scientist</small></li>
            <li className="list-group-item">Dr. Samson Enosh Babu, Department of Computer Science, NIT Jalandhar, India. <small className="designation assistant">Assistant Professor</small></li>
            <li className="list-group-item">Prasanth Kamma, Hartford, CT, 06156, USA <small className="designation architect">Lead Architect</small></li>

            
          </ul>
        </div>

        {/* Technical Program Committee */}
        <div className="committee-group mb-4">
          <h5 className="committee-title">Technical Program Committee</h5>
          <ul className="list-group">
            <li className="list-group-item">
              Mr. L. Atri Datta Ravi Tez, <small className="designation administrator">Asst. Professor & Web Developer, CSE</small>
            </li>
            <li className="list-group-item">
              Mr. A. Niranjana Rao, <small className="designation assistant">Asst. Professor, CST</small>
            </li>
          </ul>
        </div>

        {/* Organizing Committee */}
        <div className="committee-group mb-4">
          <h5 className="committee-title">Organizing Committee</h5>
          <ul className="list-group">
          <li className="list-group-item">
              Dr. Ch.Rambabu <small className="designation dean">Dean(Student Affairs)</small>
            </li>
            <li className="list-group-item">
              Dr. D.Jaya Kumari <small className="designation hod">HOD–CSE</small>
            </li>
             <li className="list-group-item">
              Dr. G.Loshma <small className="designation hod">HOD–AIML</small>
            </li>
            <li className="list-group-item">
              Dr. E.Kusuma Kumari <small className="designation hod">HOD–ECE</small>
            </li>
            <li className="list-group-item">
              Dr. D.Sudha Rani <small className="designation hod">HOD–EEE</small>
            </li>
            <li className="list-group-item">
              Dr. M.V.Ramesh <small className="designation hod">HOD–ME</small>
            </li>
            <li className="list-group-item">
              Dr. G.Radhakrishnan, <small className="designation hod">HOD–CIVIL</small>
            </li>
            <li className="list-group-item">
              Mr. D. Naveen Kumar, <small className="designation hod">HOD–MBA</small>
            </li>
            <li className="list-group-item">
              Mr. N.Raja Sekhar, <small className="designation hod">HOD–BSH</small>
            </li>
            <li className="list-group-item">
            Faculty Members of all Departments of SVEC
            </li>
          </ul>
        </div>
      </div>
      </div>
    </section>
  );
};

export default Committees;
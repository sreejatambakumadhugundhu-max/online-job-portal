import React from 'react';
import './App.css';

function App() {
  return (
    <div>
      <nav>
        <h2>JobFinder</h2>
        <div>
          <a href="#">Home</a>
          <a href="#">Jobs</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </div>
        <button>Login</button>
      </nav>

      <section className="hero">
        <h1>Find Your Dream Job</h1>
        <p>Discover thousands of job opportunities</p>

        <input type="text" placeholder="Search for jobs..." />
        <button>Search Jobs</button>
      </section>

      <section className="jobs">
        <h2>Latest Jobs</h2>

        <div className="job-card">
          <h3>Frontend Developer</h3>
          <p>Company: Google</p>
          <p>Location: Hyderabad</p>
          <button>Apply Now</button>
        </div>

        <div className="job-card">
          <h3>Java Developer</h3>
          <p>Company: Infosys</p>
          <p>Location: Bangalore</p>
          <button>Apply Now</button>
        </div>

        <div className="job-card">
          <h3>Python Developer</h3>
          <p>Company: TCS</p>
          <p>Location: Chennai</p>
          <button>Apply Now</button>
        </div>
      </section>
    </div>
  );
}

export default App;
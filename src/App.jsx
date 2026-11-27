import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState("home");
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("loggedUser") || "null")
  );

  const [users, setUsers] = useState(
    JSON.parse(localStorage.getItem("users") || "[]")
  );

  const [applications, setApplications] = useState(
    JSON.parse(localStorage.getItem("applications") || "[]")
  );

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [selectedJob, setSelectedJob] = useState("");

  const jobs = [
    { title: "Frontend Developer", company: "Google", location: "Hyderabad" },
    { title: "Java Developer", company: "Infosys", location: "Bangalore" },
    { title: "Python Developer", company: "TCS", location: "Chennai" },
    { title: "Web Developer", company: "Wipro", location: "Mumbai" }
  ];

  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem("applications", JSON.stringify(applications));
  }, [applications]);

  useEffect(() => {
    localStorage.setItem("loggedUser", JSON.stringify(user));
  }, [user]);

  const handleRegister = (e) => {
    e.preventDefault();

    if (users.some((u) => u.email === form.email)) {
      alert("Email already registered!");
      return;
    }

    const newUser = { ...form };

    setUsers([...users, newUser]);
    setUser(newUser);
    setForm({ name: "", email: "", password: "" });
    setPage("home");

    alert("Registration Successful!");
  };

  const handleLogin = (e) => {
    e.preventDefault();

    const foundUser = users.find(
      (u) =>
        u.email === form.email &&
        u.password === form.password
    );

    if (foundUser) {
      setUser(foundUser);
      setForm({ name: "", email: "", password: "" });
      setPage("home");
      alert("Login Successful!");
    } else {
      alert("Invalid Email or Password!");
    }
  };

  const handleLogout = () => {
    setUser(null);
    setPage("home");
    alert("Logged Out Successfully!");
  };

  const handleApply = (job) => {
    if (!user) {
      alert("Please Login First!");
      setPage("login");
      return;
    }

    setSelectedJob(job);
    setPage("apply");
  };

  const submitApplication = () => {
    const alreadyApplied = applications.some(
      (a) => a.email === user.email && a.job === selectedJob
    );

    if (alreadyApplied) {
      alert("You already applied for this job!");
      return;
    }

    const newApplication = {
      name: user.name,
      email: user.email,
      job: selectedJob,
      status: "Application Received"
    };

    setApplications([...applications, newApplication]);
    setPage("myApplications");

    alert("Application Submitted Successfully!");
  };

  const updateStatus = (index, status) => {
    const updated = [...applications];
    updated[index] = { ...updated[index], status };
    setApplications(updated);
  };

  const filteredJobs = jobs.filter((job) =>
    job.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">

      <header>
        <h1>Online Job Portal</h1>
        <p>Find Your Dream Job</p>

        <button onClick={() => setPage("home")}>Home</button>

        <button onClick={() => setPage("admin")}>
          Admin Panel
        </button>

        {!user ? (
          <>
            <button onClick={() => setPage("login")}>
              Login
            </button>

            <button onClick={() => setPage("register")}>
              Register
            </button>
          </>
        ) : (
          <>
            <button onClick={() => setPage("myApplications")}>
              My Applications
            </button>

            <button onClick={handleLogout}>
              Logout
            </button>
          </>
        )}
      </header>

      {page === "home" && (
        <section className="jobs">
          <h2>Available Jobs</h2>

          <p>
            {user ? `Welcome ${user.name}!` : "Find your dream job"}
          </p>

          <input
            type="text"
            placeholder="Search Jobs"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {filteredJobs.length === 0 && <p>No Jobs Found</p>}

          {filteredJobs.map((job, index) => (
            <div className="job-card" key={index}>
              <h3>{job.title}</h3>
              <p>Company: {job.company}</p>
              <p>Location: {job.location}</p>

              <button onClick={() => handleApply(job.title)}>
                Apply Now
              </button>
            </div>
          ))}
        </section>
      )}

      {page === "register" && (
        <section className="application-form">
          <h2>Candidate Registration</h2>

          <form onSubmit={handleRegister}>
            <input
              type="text"
              placeholder="Full Name"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
              required
            />

            <input
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
              required
            />

            <input
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
              required
            />

            <button type="submit">Register</button>
          </form>

          <p>
            Already registered?{" "}
            <button onClick={() => setPage("login")}>
              Login
            </button>
          </p>
        </section>
      )}

      {page === "login" && (
        <section className="application-form">
          <h2>Candidate Login</h2>

          <form onSubmit={handleLogin}>
            <input
              type="email"
              placeholder="Enter Email"
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
              required
            />

            <input
              type="password"
              placeholder="Enter Password"
              value={form.password}
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
              required
            />

            <button type="submit">Login</button>
          </form>

          <p>
            New Candidate?{" "}
            <button onClick={() => setPage("register")}>
              Register
            </button>
          </p>
        </section>
      )}

      {page === "apply" && (
        <section className="application-form">
          <h2>Job Application</h2>

          <p>Candidate: {user?.name}</p>
          <p>Applying for: {selectedJob}</p>

          <button onClick={submitApplication}>
            Submit Application
          </button>

          <button onClick={() => setPage("home")}>
            Cancel
          </button>
        </section>
      )}

      {page === "myApplications" && (
        <section className="jobs">
          <h2>My Applications</h2>

          {applications.filter(
            (a) => a.email === user?.email
          ).length === 0 ? (
            <p>No applications submitted yet.</p>
          ) : (
            applications
              .filter((a) => a.email === user?.email)
              .map((app, index) => (
                <div className="job-card" key={index}>
                  <h3>{app.job}</h3>
                  <p>Status: {app.status}</p>
                </div>
              ))
          )}
        </section>
      )}

      {page === "admin" && (
        <section className="jobs">
          <h2>Admin Panel</h2>

          <h3>Total Applications: {applications.length}</h3>

          {applications.length === 0 ? (
            <p>No Applications Found</p>
          ) : (
            applications.map((app, index) => (
              <div className="job-card" key={index}>
                <h3>{app.name}</h3>
                <p>Email: {app.email}</p>
                <p>Applied Job: {app.job}</p>
                <p>Status: {app.status}</p>

                <label>Update Status:</label>

                <select
                  value={app.status}
                  onChange={(e) =>
                    updateStatus(index, e.target.value)
                  }
                >
                  <option value="Application Received">
                    Application Received
                  </option>

                  <option value="Candidate Selected">
                    Candidate Selected
                  </option>

                  <option value="Application Rejected">
                    Application Rejected
                  </option>
                </select>
              </div>
            ))
          )}
        </section>
      )}

    </div>
  );
}

export default App;
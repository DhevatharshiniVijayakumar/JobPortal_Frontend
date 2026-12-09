
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Search,
  Briefcase,
  Bookmark,
  User,
  Settings,
  LogOut,
  MapPin,
  Clock,
  Menu,
  X,
  FileText
} from "lucide-react";
import "./Dashboard.css";

const API = "https://jobportal-backend-3v7s.onrender.com";

function JobSeekerDashboard() {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const [activeMenu, setActiveMenu] = useState("Dashboard");
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [profile, setProfile] = useState(
    JSON.parse(localStorage.getItem("user") || "{}")
  );

  const [savedJobs, setSavedJobs] = useState(
    JSON.parse(localStorage.getItem("savedJobs") || "[]")
  );

  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);

  // Check login
  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    fetchJobs();
    fetchApplications();
    fetchProfile();
  }, []);

  // Fetch active jobs
  const fetchJobs = async (searchText = "") => {
    try {
      setLoading(true);

      const response = await fetch(
        `${API}/api/jobs?search=${encodeURIComponent(searchText)}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load jobs");
      }

      setJobs(data);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Fetch applications
  const fetchApplications = async () => {
    try {
      const response = await fetch(
        `${API}/api/applications/my-applications`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (response.ok) {
        setApplications(data);
      }
    } catch (err) {
      console.error("Applications error:", err);
    }
  };

  // Fetch profile
  const fetchProfile = async () => {
    try {
      const response = await fetch(`${API}/api/auth/me`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (response.ok) {
        setProfile(data.user);
        localStorage.setItem("user", JSON.stringify(data.user));
      }
    } catch (err) {
      console.error("Profile error:", err);
    }
  };

  // Search jobs
  const handleSearch = (value) => {
    setSearch(value);

    const timeout = setTimeout(() => {
      fetchJobs(value);
    }, 400);

    return () => clearTimeout(timeout);
  };

  // Save / unsave job
  const toggleSaveJob = (jobId) => {
    const updated = savedJobs.includes(jobId)
      ? savedJobs.filter((id) => id !== jobId)
      : [...savedJobs, jobId];

    setSavedJobs(updated);
    localStorage.setItem("savedJobs", JSON.stringify(updated));
  };

  // Apply for job
  const applyForJob = async (jobId) => {
    const alreadyApplied = applications.some(
      (application) =>
        application.job?._id === jobId ||
        application.job === jobId
    );

    if (alreadyApplied) {
      alert("You have already applied for this job.");
      return;
    }

    const resume = window.prompt(
      "Enter your resume link (Google Drive or portfolio URL):"
    );

    if (resume === null) return;

    const coverLetter = window.prompt(
      "Enter your cover letter:"
    );

    if (coverLetter === null) return;

    try {
      const response = await fetch(
        `${API}/api/applications/${jobId}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            resume,
            coverLetter
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Application failed");
      }

      alert("Application submitted successfully!");

      fetchApplications();
    } catch (err) {
      alert(err.message);
    }
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Find Jobs", icon: Search },
    { name: "My Applications", icon: FileText },
    { name: "Saved Jobs", icon: Bookmark },
    { name: "My Profile", icon: User },
    { name: "Settings", icon: Settings }
  ];

  const shortlisted = applications.filter(
    (application) => application.status === "shortlisted"
  ).length;

  const displayedJobs =
    activeMenu === "Saved Jobs"
      ? jobs.filter((job) => savedJobs.includes(job._id))
      : jobs;

  return (
    <div className="dashboard-layout">

      {/* Mobile menu */}
      <button
        className="mobile-menu-button"
        onClick={() => setMobileMenu(!mobileMenu)}
      >
        {mobileMenu ? <X /> : <Menu />}
      </button>

      {/* Sidebar */}
      <aside
        className={`dashboard-sidebar ${
          mobileMenu ? "mobile-open" : ""
        }`}
      >
        <div className="dashboard-brand">
          <h2>JobSphere</h2>
        </div>

        <div className="sidebar-navigation">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`sidebar-link ${
                  activeMenu === item.name ? "active" : ""
                }`}
                onClick={() => {
                  setActiveMenu(item.name);
                  setMobileMenu(false);
                }}
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </div>

        <div className="sidebar-help">
          <button onClick={handleLogout} className="sidebar-link">
            <LogOut size={19} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="dashboard-main">

        <header className="dashboard-topbar">
          <div>
            <h3>Job Seeker Portal</h3>
          </div>

          <div>
            <strong>{profile?.name || "Job Seeker"}</strong>
          </div>
        </header>

        <div className="dashboard-content">

          {/* Dashboard */}
          {activeMenu === "Dashboard" && (
            <>
              <section className="dashboard-welcome">
                <h1>
                  Welcome, {profile?.name || "Job Seeker"}!
                </h1>
                <p>
                  Find your dream job and track your applications.
                </p>
              </section>

              <section className="dashboard-stats">

                <div className="stat-card">
                  <Briefcase />
                  <h2>{applications.length}</h2>
                  <p>Total Applications</p>
                </div>

                <div className="stat-card">
                  <FileText />
                  <h2>{shortlisted}</h2>
                  <p>Shortlisted</p>
                </div>

                <div className="stat-card">
                  <Bookmark />
                  <h2>{savedJobs.length}</h2>
                  <p>Saved Jobs</p>
                </div>

              </section>

              <section className="job-section">
                <h2>Recommended Jobs</h2>

                {loading ? (
                  <p>Loading jobs...</p>
                ) : error ? (
                  <p>{error}</p>
                ) : jobs.length === 0 ? (
                  <p>No active jobs available currently.</p>
                ) : (
                  jobs.slice(0, 5).map((job) => (
                    <div className="job-card" key={job._id}>
                      <div>
                        <h3>{job.title}</h3>
                        <p>{job.company}</p>

                        <p>
                          <MapPin size={15} /> {job.location}
                        </p>

                        <p>{job.salary}</p>
                      </div>

                      <div className="job-actions">
                        <button
                          onClick={() => toggleSaveJob(job._id)}
                        >
                          {savedJobs.includes(job._id)
                            ? "Saved"
                            : "Save"}
                        </button>

                        <button
                          onClick={() => applyForJob(job._id)}
                        >
                          Apply Now
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </section>
            </>
          )}

          {/* Find Jobs */}
          {activeMenu === "Find Jobs" && (
            <section className="job-section">
              <h1>Find Jobs</h1>
              <p>Explore available opportunities.</p>

              <input
                type="text"
                placeholder="Search job title or company..."
                value={search}
                onChange={(e) => handleSearch(e.target.value)}
              />

              {loading ? (
                <p>Loading jobs...</p>
              ) : error ? (
                <p>{error}</p>
              ) : displayedJobs.length === 0 ? (
                <p>No jobs found.</p>
              ) : (
                displayedJobs.map((job) => (
                  <div className="job-card" key={job._id}>
                    <div>
                      <h3>{job.title}</h3>
                      <p>{job.company}</p>

                      <p>
                        <MapPin size={15} /> {job.location}
                      </p>

                      <p>
                        <Clock size={15} /> {job.jobType}
                      </p>

                      <p>{job.salary}</p>
                      <p>{job.description}</p>
                    </div>

                    <div className="job-actions">
                      <button
                        onClick={() => toggleSaveJob(job._id)}
                      >
                        {savedJobs.includes(job._id)
                          ? "Saved"
                          : "Save Job"}
                      </button>

                      <button
                        onClick={() => applyForJob(job._id)}
                      >
                        Apply Now
                      </button>
                    </div>
                  </div>
                ))
              )}
            </section>
          )}

          {/* Applications */}
          {activeMenu === "My Applications" && (
            <section className="job-section">
              <h1>My Applications</h1>

              {applications.length === 0 ? (
                <p>You haven't applied for any jobs yet.</p>
              ) : (
                applications.map((application) => (
                  <div
                    className="job-card"
                    key={application._id}
                  >
                    <div>
                      <h3>
                        {application.job?.title || "Job"}
                      </h3>

                      <p>
                        {application.job?.company || ""}
                      </p>

                      <p>
                        Applied on:{" "}
                        {new Date(
                          application.createdAt
                        ).toLocaleDateString()}
                      </p>

                      <p>
                        Status: <strong>{application.status}</strong>
                      </p>
                    </div>
                  </div>
                ))
              )}
            </section>
          )}

          {/* Saved Jobs */}
          {activeMenu === "Saved Jobs" && (
            <section className="job-section">
              <h1>Saved Jobs</h1>

              {displayedJobs.length === 0 ? (
                <p>You haven't saved any jobs yet.</p>
              ) : (
                displayedJobs.map((job) => (
                  <div className="job-card" key={job._id}>
                    <div>
                      <h3>{job.title}</h3>
                      <p>{job.company}</p>
                      <p>{job.location}</p>
                      <p>{job.salary}</p>
                    </div>

                    <div className="job-actions">
                      <button
                        onClick={() => toggleSaveJob(job._id)}
                      >
                        Remove
                      </button>

                      <button
                        onClick={() => applyForJob(job._id)}
                      >
                        Apply Now
                      </button>
                    </div>
                  </div>
                ))
              )}
            </section>
          )}

          {/* Profile */}
          {activeMenu === "My Profile" && (
            <section className="placeholder-section">
              <h1>My Profile</h1>

              <p><strong>Name:</strong> {profile?.name}</p>
              <p><strong>Email:</strong> {profile?.email}</p>
              <p><strong>Role:</strong> {profile?.role}</p>
              <p><strong>Phone:</strong> {profile?.phone || "Not added"}</p>
            </section>
          )}

          {/* Settings */}
          {activeMenu === "Settings" && (
            <section className="placeholder-section">
              <h1>Settings</h1>
              <p>Manage your JobSphere account.</p>

              <button onClick={handleLogout}>
                Logout
              </button>
            </section>
          )}

        </div>

        <footer className="dashboard-footer">
          © 2026 JobSphere. All rights reserved.
        </footer>

      </main>
    </div>
  );
}

export default JobSeekerDashboard;

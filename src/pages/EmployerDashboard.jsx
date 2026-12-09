
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Briefcase,
  PlusCircle,
  Users,
  LogOut,
  Menu,
  X,
  Trash2,
  Edit,
  Eye,
  MapPin,
  FileText
} from "lucide-react";
import "./Dashboard.css";

const API = "https://jobportal-backend-3v7s.onrender.com";

const initialForm = {
  title: "",
  location: "",
  description: "",
  requirements: "",
  salary: "",
  jobType: "Full Time",
  category: "Technology"
};

function EmployerDashboard() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [activeMenu, setActiveMenu] = useState("Dashboard");
  const [mobileMenu, setMobileMenu] = useState(false);

  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);

  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [selectedJob, setSelectedJob] = useState(null);

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`
  };

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    fetchMyJobs();
  }, []);

  // Fetch employer's jobs
  const fetchMyJobs = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        `${API}/api/jobs/employer/my-jobs`,
        { headers }
      );

      const data = await response.json();

      if (response.status === 401 || response.status === 403) {
        handleLogout();
        return;
      }

      if (!response.ok) {
        throw new Error(data.message || "Unable to fetch jobs");
      }

      setJobs(data);
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  // Form input changes
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // Reset form
  const resetForm = () => {
    setForm(initialForm);
    setEditingId(null);
  };

  // Post or update job
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title || !form.location || !form.description) {
      alert("Please fill in title, location and description.");
      return;
    }

    const jobData = {
      ...form,
      requirements: form.requirements
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean)
    };

    try {
      setSaving(true);

      const url = editingId
        ? `${API}/api/jobs/${editingId}`
        : `${API}/api/jobs`;

      const response = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers,
        body: JSON.stringify(jobData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to save job");
      }

      alert(data.message);

      resetForm();
      setActiveMenu("Manage Jobs");
      await fetchMyJobs();
    } catch (error) {
      alert(error.message);
    } finally {
      setSaving(false);
    }
  };

  // Edit job
  const editJob = (job) => {
    setForm({
      title: job.title || "",
      location: job.location || "",
      description: job.description || "",
      requirements: (job.requirements || []).join(", "),
      salary: job.salary || "",
      jobType: job.jobType || "Full Time",
      category: job.category || "Technology"
    });

    setEditingId(job._id);
    setActiveMenu("Post Job");
  };

  // Delete job
  const deleteJob = async (id) => {
    if (!window.confirm("Are you sure you want to delete this job?")) {
      return;
    }

    try {
      const response = await fetch(
        `${API}/api/jobs/${id}`,
        {
          method: "DELETE",
          headers
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to delete job");
      }

      alert(data.message);
      await fetchMyJobs();
    } catch (error) {
      alert(error.message);
    }
  };

  // View applicants
  const viewApplicants = async (job) => {
    try {
      const response = await fetch(
        `${API}/api/applications/job/${job._id}`,
        { headers }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to fetch applicants");
      }

      setSelectedJob(job);
      setApplications(data);
      setActiveMenu("Applicants");
    } catch (error) {
      alert(error.message);
    }
  };

  // Update applicant status
  const updateApplicationStatus = async (applicationId, status) => {
    try {
      const response = await fetch(
        `${API}/api/applications/${applicationId}/status`,
        {
          method: "PATCH",
          headers,
          body: JSON.stringify({ status })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to update status");
      }

      alert(data.message);

      if (selectedJob) {
        await viewApplicants(selectedJob);
      }
    } catch (error) {
      alert(error.message);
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
    { name: "Manage Jobs", icon: Briefcase },
    { name: "Post Job", icon: PlusCircle }
  ];

  const totalApplicants = applications.length;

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

                  if (item.name === "Post Job") {
                    resetForm();
                  }
                }}
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </div>

        <div className="sidebar-help">
          <button className="sidebar-link" onClick={handleLogout}>
            <LogOut size={19} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="dashboard-main">

        <header className="dashboard-topbar">
          <h3>Employer Portal</h3>
          <strong>Employer</strong>
        </header>

        <div className="dashboard-content">

          {/* Dashboard */}
          {activeMenu === "Dashboard" && (
            <>
              <section className="dashboard-welcome">
                <h1>Welcome, Employer!</h1>
                <p>
                  Manage your job postings and find talented candidates.
                </p>
              </section>

              <section className="dashboard-stats">

                <div className="stat-card">
                  <Briefcase />
                  <h2>{jobs.length}</h2>
                  <p>Total Jobs</p>
                </div>

                <div className="stat-card">
                  <Briefcase />
                  <h2>
                    {jobs.filter((job) => job.status === "active").length}
                  </h2>
                  <p>Active Jobs</p>
                </div>

                <div className="stat-card">
                  <FileText />
                  <h2>{totalApplicants}</h2>
                  <p>Applicants Loaded</p>
                </div>

              </section>

              <section className="job-section">
                <h2>Recent Job Posts</h2>

                {loading ? (
                  <p>Loading jobs...</p>
                ) : jobs.length === 0 ? (
                  <p>You haven't posted any jobs yet.</p>
                ) : (
                  jobs.slice(0, 5).map((job) => (
                    <div className="job-card" key={job._id}>
                      <div>
                        <h3>{job.title}</h3>
                        <p>{job.company}</p>
                        <p>{job.location}</p>
                        <p>Status: {job.status}</p>
                      </div>

                      <div className="job-actions">
                        <button onClick={() => viewApplicants(job)}>
                          <Users size={15} /> Applicants
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </section>
            </>
          )}

          {/* Post Job */}
          {activeMenu === "Post Job" && (
            <section className="job-section">
              <h1>{editingId ? "Edit Job" : "Post a New Job"}</h1>
              <p>Enter the details of your job opportunity.</p>

              <form onSubmit={handleSubmit} className="employer-form">

                <label>Job Title *</label>
                <input
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="Example: Python Developer"
                  required
                />

                <label>Location *</label>
                <input
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  placeholder="Example: Chennai"
                  required
                />

                <label>Job Description *</label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Describe the job responsibilities..."
                  rows="5"
                  required
                />

                <label>Requirements</label>
                <textarea
                  name="requirements"
                  value={form.requirements}
                  onChange={handleChange}
                  placeholder="JavaScript, React, Node.js (separate with commas)"
                  rows="3"
                />

                <label>Salary</label>
                <input
                  name="salary"
                  value={form.salary}
                  onChange={handleChange}
                  placeholder="Example: ₹4-6 LPA"
                />

                <label>Job Type</label>
                <select
                  name="jobType"
                  value={form.jobType}
                  onChange={handleChange}
                >
                  <option>Full Time</option>
                  <option>Part Time</option>
                  <option>Internship</option>
                  <option>Contract</option>
                </select>

                <label>Category</label>
                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                >
                  <option>Technology</option>
                  <option>Design</option>
                  <option>Marketing</option>
                  <option>Finance</option>
                  <option>Human Resources</option>
                  <option>Sales</option>
                  <option>Other</option>
                </select>

                <div className="job-actions">
                  <button type="submit" disabled={saving}>
                    {saving
                      ? "Saving..."
                      : editingId
                      ? "Update Job"
                      : "Publish Job"}
                  </button>

                  {editingId && (
                    <button type="button" onClick={resetForm}>
                      Cancel
                    </button>
                  )}
                </div>

              </form>
            </section>
          )}

          {/* Manage Jobs */}
          {activeMenu === "Manage Jobs" && (
            <section className="job-section">
              <h1>Manage Your Jobs</h1>

              <button
                onClick={() => {
                  resetForm();
                  setActiveMenu("Post Job");
                }}
              >
                <PlusCircle size={16} /> Post New Job
              </button>

              {loading ? (
                <p>Loading jobs...</p>
              ) : jobs.length === 0 ? (
                <p>No job postings found.</p>
              ) : (
                jobs.map((job) => (
                  <div className="job-card" key={job._id}>
                    <div>
                      <h3>{job.title}</h3>
                      <p>{job.company}</p>
                      <p><MapPin size={15} /> {job.location}</p>
                      <p>{job.salary}</p>
                      <p>Job Type: {job.jobType}</p>
                      <p>Status: {job.status}</p>
                    </div>

                    <div className="job-actions">
                      <button onClick={() => viewApplicants(job)}>
                        <Eye size={15} /> Applicants
                      </button>

                      <button onClick={() => editJob(job)}>
                        <Edit size={15} /> Edit
                      </button>

                      <button onClick={() => deleteJob(job._id)}>
                        <Trash2 size={15} /> Delete
                      </button>
                    </div>
                  </div>
                ))
              )}
            </section>
          )}

          {/* Applicants */}
          {activeMenu === "Applicants" && (
            <section className="job-section">
              <h1>Applicants</h1>

              {selectedJob && (
                <p>Job: {selectedJob.title}</p>
              )}

              {applications.length === 0 ? (
                <p>No applicants have applied for this job yet.</p>
              ) : (
                applications.map((application) => (
                  <div className="job-card" key={application._id}>
                    <div>
                      <h3>
                        {application.applicant?.name || "Applicant"}
                      </h3>

                      <p>
                        Email: {application.applicant?.email}
                      </p>

                      <p>
                        Phone: {application.applicant?.phone || "Not provided"}
                      </p>

                      <p>
                        Resume:{" "}
                        {application.resume ? (
                          <a
                            href={application.resume}
                            target="_blank"
                            rel="noreferrer"
                          >
                            View Resume
                          </a>
                        ) : (
                          "Not provided"
                        )}
                      </p>

                      <p>
                        Cover Letter: {application.coverLetter || "Not provided"}
                      </p>

                      <p>
                        Status: <strong>{application.status}</strong>
                      </p>
                    </div>

                    <div className="job-actions">
                      <button
                        onClick={() =>
                          updateApplicationStatus(
                            application._id,
                            "shortlisted"
                          )
                        }
                      >
                        Shortlist
                      </button>

                      <button
                        onClick={() =>
                          updateApplicationStatus(
                            application._id,
                            "accepted"
                          )
                        }
                      >
                        Accept
                      </button>

                      <button
                        onClick={() =>
                          updateApplicationStatus(
                            application._id,
                            "rejected"
                          )
                        }
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                ))
              )}

              <button onClick={() => setActiveMenu("Manage Jobs")}>
                Back to Jobs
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

export default EmployerDashboard;

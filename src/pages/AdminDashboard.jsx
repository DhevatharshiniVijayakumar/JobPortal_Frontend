
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Briefcase,
  FileText,
  Trash2,
  LogOut,
  Menu,
  X,
  Building2,
  UserCheck
} from "lucide-react";
import "./Dashboard.css";

const API = "https://jobportal-backend-3v7s.onrender.com";

function AdminDashboard() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [activeMenu, setActiveMenu] = useState("Dashboard");
  const [mobileMenu, setMobileMenu] = useState(false);

  const [stats, setStats] = useState({
    totalUsers: 0,
    totalEmployers: 0,
    totalJobSeekers: 0,
    totalJobs: 0,
    totalApplications: 0
  });

  const [users, setUsers] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);

  const headers = {
    Authorization: `Bearer ${token}`
  };

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    await Promise.all([
      fetchStats(),
      fetchUsers(),
      fetchJobs()
    ]);
  };

  const fetchStats = async () => {
    try {
      const response = await fetch(`${API}/api/admin/stats`, {
        headers
      });

      const data = await response.json();

      if (response.status === 401 || response.status === 403) {
        handleLogout();
        return;
      }

      if (response.ok) {
        setStats(data);
      }
    } catch (error) {
      console.error("Stats error:", error);
    }
  };

  const fetchUsers = async () => {
    try {
      setLoading(true);

      const response = await fetch(`${API}/api/admin/users`, {
        headers
      });

      const data = await response.json();

      if (response.status === 401 || response.status === 403) {
        handleLogout();
        return;
      }

      if (response.ok) {
        setUsers(data);
      }
    } catch (error) {
      console.error("Users error:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchJobs = async () => {
    try {
      const response = await fetch(`${API}/api/admin/jobs`, {
        headers
      });

      const data = await response.json();

      if (response.ok) {
        setJobs(data);
      }
    } catch (error) {
      console.error("Jobs error:", error);
    }
  };

  const deleteUser = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) {
      return;
    }

    try {
      const response = await fetch(`${API}/api/admin/users/${id}`, {
        method: "DELETE",
        headers
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to delete user");
      }

      alert(data.message);
      await loadDashboard();
    } catch (error) {
      alert(error.message);
    }
  };

  const deleteJob = async (id) => {
    if (!window.confirm("Are you sure you want to delete this job?")) {
      return;
    }

    try {
      const response = await fetch(`${API}/api/admin/jobs/${id}`, {
        method: "DELETE",
        headers
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to delete job");
      }

      alert(data.message);
      await loadDashboard();
    } catch (error) {
      alert(error.message);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Manage Users", icon: Users },
    { name: "Manage Jobs", icon: Briefcase }
  ];

  return (
    <div className="dashboard-layout">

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
          <button className="sidebar-link" onClick={handleLogout}>
            <LogOut size={19} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="dashboard-main">

        <header className="dashboard-topbar">
          <h3>Admin Portal</h3>
          <strong>Administrator</strong>
        </header>

        <div className="dashboard-content">

          {/* Dashboard Overview */}
          {activeMenu === "Dashboard" && (
            <>
              <section className="dashboard-welcome">
                <h1>Welcome, Admin!</h1>
                <p>
                  Monitor and manage the JobSphere platform.
                </p>
              </section>

              <section className="dashboard-stats">

                <div className="stat-card">
                  <Users />
                  <h2>{stats.totalUsers}</h2>
                  <p>Total Users</p>
                </div>

                <div className="stat-card">
                  <UserCheck />
                  <h2>{stats.totalJobSeekers}</h2>
                  <p>Job Seekers</p>
                </div>

                <div className="stat-card">
                  <Building2 />
                  <h2>{stats.totalEmployers}</h2>
                  <p>Employers</p>
                </div>

                <div className="stat-card">
                  <Briefcase />
                  <h2>{stats.totalJobs}</h2>
                  <p>Total Jobs</p>
                </div>

                <div className="stat-card">
                  <FileText />
                  <h2>{stats.totalApplications}</h2>
                  <p>Applications</p>
                </div>

              </section>

              <section className="job-section">
                <h2>Recent Users</h2>

                {users.slice(0, 5).map((user) => (
                  <div className="job-card" key={user._id}>
                    <div>
                      <h3>{user.name}</h3>
                      <p>{user.email}</p>
                      <p>Role: {user.role}</p>
                    </div>
                  </div>
                ))}
              </section>

              <section className="job-section">
                <h2>Recent Job Posts</h2>

                {jobs.slice(0, 5).map((job) => (
                  <div className="job-card" key={job._id}>
                    <div>
                      <h3>{job.title}</h3>
                      <p>{job.company}</p>
                      <p>{job.location}</p>
                      <p>Status: {job.status}</p>
                    </div>
                  </div>
                ))}
              </section>
            </>
          )}

          {/* Manage Users */}
          {activeMenu === "Manage Users" && (
            <section className="job-section">
              <h1>Manage Users</h1>
              <p>View and manage registered users.</p>

              {loading ? (
                <p>Loading users...</p>
              ) : users.length === 0 ? (
                <p>No users found.</p>
              ) : (
                users.map((user) => (
                  <div className="job-card" key={user._id}>
                    <div>
                      <h3>{user.name}</h3>
                      <p>{user.email}</p>
                      <p>Role: {user.role}</p>
                      {user.companyName && (
                        <p>Company: {user.companyName}</p>
                      )}
                      <p>
                        Joined:{" "}
                        {new Date(user.createdAt).toLocaleDateString()}
                      </p>
                    </div>

                    <div className="job-actions">
                      <button
                        onClick={() => deleteUser(user._id)}
                      >
                        <Trash2 size={15} /> Delete
                      </button>
                    </div>
                  </div>
                ))
              )}
            </section>
          )}

          {/* Manage Jobs */}
          {activeMenu === "Manage Jobs" && (
            <section className="job-section">
              <h1>Manage Jobs</h1>
              <p>View and manage all job postings.</p>

              {jobs.length === 0 ? (
                <p>No jobs found.</p>
              ) : (
                jobs.map((job) => (
                  <div className="job-card" key={job._id}>
                    <div>
                      <h3>{job.title}</h3>
                      <p>Company: {job.company}</p>
                      <p>Location: {job.location}</p>
                      <p>Salary: {job.salary}</p>
                      <p>
                        Employer: {job.employer?.name || "Unknown"}
                      </p>
                      <p>Status: {job.status}</p>
                    </div>

                    <div className="job-actions">
                      <button
                        onClick={() => deleteJob(job._id)}
                      >
                        <Trash2 size={15} /> Delete Job
                      </button>
                    </div>
                  </div>
                ))
              )}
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

export default AdminDashboard;

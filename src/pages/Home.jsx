
import React, { useState } from "react";
import {
  Search, MapPin, ArrowRight, BriefcaseBusiness,
  Users, Building2, TrendingUp, Menu, X,
  Code, Palette, BarChart3, Megaphone,
  Clock, Bookmark, ChevronRight
} from "lucide-react";
import { Link } from "react-router-dom";
import "../App.css";

const jobs = [
  {
    id: 1,
    company: "Google",
    role: "Frontend Developer",
    location: "Bangalore, India",
    type: "Full Time",
    salary: "₹8-12 LPA",
    category: "Technology",
    logo: "G",
    color: "#4285F4",
    posted: "2 days ago"
  },
  {
    id: 2,
    company: "Microsoft",
    role: "Software Engineer",
    location: "Hyderabad, India",
    type: "Full Time",
    salary: "₹10-16 LPA",
    category: "Technology",
    logo: "M",
    color: "#00A4EF",
    posted: "1 day ago"
  },
  {
    id: 3,
    company: "Zoho",
    role: "Python Developer",
    location: "Chennai, India",
    type: "Full Time",
    salary: "₹5-8 LPA",
    category: "Technology",
    logo: "Z",
    color: "#E85D3F",
    posted: "3 days ago"
  },
  {
    id: 4,
    company: "Canva",
    role: "UI/UX Designer",
    location: "Remote",
    type: "Remote",
    salary: "₹6-10 LPA",
    category: "Design",
    logo: "C",
    color: "#00C4CC",
    posted: "Today"
  },
  {
    id: 5,
    company: "Deloitte",
    role: "Business Analyst",
    location: "Mumbai, India",
    type: "Full Time",
    salary: "₹7-11 LPA",
    category: "Business",
    logo: "D",
    color: "#86BC25",
    posted: "2 days ago"
  },
  {
    id: 6,
    company: "Amazon",
    role: "Marketing Executive",
    location: "Pune, India",
    type: "Hybrid",
    salary: "₹5-9 LPA",
    category: "Marketing",
    logo: "A",
    color: "#FF9900",
    posted: "4 days ago"
  }
];

const categories = [
  { name: "Technology", count: "1,240+", icon: Code },
  { name: "Design", count: "850+", icon: Palette },
  { name: "Business", count: "620+", icon: BarChart3 },
  { name: "Marketing", count: "490+", icon: Megaphone }
];

function Home() {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("All");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [saved, setSaved] = useState([]);

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      `${job.role} ${job.company}`.toLowerCase()
        .includes(search.toLowerCase());

    const matchesLocation =
      job.location.toLowerCase().includes(location.toLowerCase());

    const matchesCategory =
      category === "All" || job.category === category;

    return matchesSearch && matchesLocation && matchesCategory;
  });

  const toggleSave = (id) => {
    setSaved((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  return (
    <div className="app">

      {/* NAVBAR */}
      <nav className="navbar">
        <Link to="/" className="logo">
          <span className="logo-icon">
            <BriefcaseBusiness size={23} />
          </span>
          Job<span>Sphere</span>
        </Link>

        <button
          className="menu-toggle"
          onClick={() => setMobileMenu(!mobileMenu)}
        >
          {mobileMenu ? <X /> : <Menu />}
        </button>

        <div className={`nav-links ${mobileMenu ? "show" : ""}`}>
          <a href="#home" onClick={() => setMobileMenu(false)}>Home</a>
          <a href="#jobs" onClick={() => setMobileMenu(false)}>Find Jobs</a>
          <a href="#categories" onClick={() => setMobileMenu(false)}>Categories</a>
          <a href="#about" onClick={() => setMobileMenu(false)}>About Us</a>
        </div>

        <div className="nav-buttons">
          <Link to="/login" className="login-btn">Log In</Link>
          <Link to="/register" className="signup-btn">Get Started</Link>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-content">

          <div className="hero-tag">
            <span className="live-dot"></span>
            YOUR NEXT CAREER STARTS HERE
          </div>

          <h1>
            Discover your
            <span> dream career.</span>
            <br />
            Make it happen.
          </h1>

          <p className="hero-description">
            Explore thousands of opportunities from leading companies.
            Find the perfect job that matches your skills and ambitions.
          </p>

          <div className="search-box">
            <div className="search-field">
              <Search size={21} />
              <input
                placeholder="Job title or company"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="search-divider"></div>

            <div className="search-field">
              <MapPin size={21} />
              <input
                placeholder="Location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>

            <a href="#jobs" className="search-button">
              Search Jobs <ArrowRight size={18} />
            </a>
          </div>

          <div className="popular-search">
            <strong>Popular:</strong>
            <button onClick={() => setSearch("Developer")}>Developer</button>
            <button onClick={() => setSearch("Designer")}>Designer</button>
            <button onClick={() => setSearch("Engineer")}>Engineer</button>
          </div>

          <div className="hero-stats">
            <div>
              <h3>10K+</h3>
              <p>Active Jobs</p>
            </div>
            <div>
              <h3>5K+</h3>
              <p>Companies</p>
            </div>
            <div>
              <h3>25K+</h3>
              <p>Job Seekers</p>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-circle"></div>
          <div className="visual-card main-visual-card">
            <div className="visual-top">
              <div className="visual-logo">J</div>
              <span className="hiring-label">HIRING NOW</span>
            </div>
            <h3>Find your next opportunity</h3>
            <p>Connect with companies that value your talent.</p>
            <div className="visual-people">
              <span>JD</span><span>AK</span><span>RS</span>
              <small>+2k candidates joined</small>
            </div>
          </div>

          <div className="floating-card float-one">
            <div className="float-icon"><TrendingUp /></div>
            <div><strong>Career Growth</strong><small>Build your future</small></div>
          </div>

          <div className="floating-card float-two">
            <div className="float-icon green"><Users /></div>
            <div><strong>Easy Application</strong><small>Apply in minutes</small></div>
          </div>
        </div>
      </section>

      {/* TRUSTED COMPANIES */}
      <section className="trusted">
        <p>CONNECT WITH OPPORTUNITIES AT TOP COMPANIES</p>
        <div className="company-list">
          <span>Google</span>
          <span>Microsoft</span>
          <span>amazon</span>
          <span>zoho</span>
          <span>Adobe</span>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="section categories-section" id="categories">
        <div className="section-heading">
          <div>
            <span className="eyebrow">EXPLORE OPPORTUNITIES</span>
            <h2>Browse by <span>category</span></h2>
            <p>Discover roles across different industries.</p>
          </div>
          <a href="#jobs" className="text-link">Explore all jobs <ArrowRight size={17}/></a>
        </div>

        <div className="category-grid">
          {categories.map((item) => {
            const Icon = item.icon;
            return (
              <button
                className={`category-card ${category === item.name ? "active-category" : ""}`}
                key={item.name}
                onClick={() => {
                  setCategory(category === item.name ? "All" : item.name);
                  document.getElementById("jobs").scrollIntoView();
                }}
              >
                <div className="category-icon"><Icon size={25}/></div>
                <h3>{item.name}</h3>
                <p>{item.count} jobs available</p>
                <ChevronRight className="category-arrow" size={20}/>
              </button>
            );
          })}
        </div>
      </section>

      {/* FEATURED JOBS */}
      <section className="section jobs-section" id="jobs">
        <div className="section-heading">
          <div>
            <span className="eyebrow">HANDPICKED FOR YOU</span>
            <h2>Featured <span>jobs</span></h2>
            <p>Find your next opportunity from our latest listings.</p>
          </div>
          <button
            className="text-link"
            onClick={() => {
              setCategory("All");
              setSearch("");
              setLocation("");
            }}
          >
            Clear filters <ArrowRight size={17}/>
          </button>
        </div>

        <div className="filter-tabs">
          {["All", "Technology", "Design", "Business", "Marketing"].map((item) => (
            <button
              key={item}
              className={category === item ? "filter-active" : ""}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="jobs-grid">
          {filteredJobs.length > 0 ? filteredJobs.map((job) => (
            <div className="job-card" key={job.id}>
              <div className="job-card-top">
                <div className="company-logo" style={{ background: job.color }}>
                  {job.logo}
                </div>
                <button
                  className={`save-btn ${saved.includes(job.id) ? "saved" : ""}`}
                  onClick={() => toggleSave(job.id)}
                  aria-label="Save job"
                >
                  <Bookmark size={20} fill={saved.includes(job.id) ? "currentColor" : "none"}/>
                </button>
              </div>

              <span className="posted">{job.posted}</span>
              <h3>{job.role}</h3>
              <p className="company-name">{job.company}</p>

              <div className="job-info">
                <span><MapPin size={15}/> {job.location}</span>
                <span><Clock size={15}/> {job.type}</span>
              </div>

              <div className="job-card-bottom">
                <div>
                  <strong>{job.salary}</strong>
                  <small>Annual salary</small>
                </div>
                <Link to="/login" className="apply-btn">
                  Apply <ArrowRight size={16}/>
                </Link>
              </div>
            </div>
          )) : (
            <div className="no-jobs">
              <Search size={35}/>
              <h3>No jobs found</h3>
              <p>Try changing your search or filters.</p>
              <button onClick={() => {
                setSearch("");
                setLocation("");
                setCategory("All");
              }}>Reset search</button>
            </div>
          )}
        </div>
      </section>

      {/* ABOUT / CTA */}
      <section className="cta-section" id="about">
        <div>
          <span className="eyebrow">GROW WITH US</span>
          <h2>Ready to take the next step in your career?</h2>
          <p>Join our community and discover opportunities that move your career forward.</p>
        </div>
        <Link to="/register" className="cta-button">
          Create Free Account <ArrowRight size={19}/>
        </Link>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-main">
          <div className="footer-brand">
            <Link to="/" className="logo">
              <span className="logo-icon"><BriefcaseBusiness size={22}/></span>
              Job<span>Sphere</span>
            </Link>
            <p>Connecting great talent with great opportunities. Your career journey starts here.</p>
          </div>

          <div className="footer-column">
            <h4>For Candidates</h4>
            <a href="#jobs">Browse Jobs</a>
            <Link to="/register">Create Account</Link>
            <a href="#categories">Job Categories</a>
          </div>

          <div className="footer-column">
            <h4>For Employers</h4>
            <Link to="/register">Post a Job</Link>
            <Link to="/login">Employer Login</Link>
            <a href="#about">Hiring Solutions</a>
          </div>

          <div className="footer-column">
            <h4>Account</h4>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
            <Link to="/login">Admin Login</Link>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 JobSphere. All rights reserved.</p>
          <p>Made for your career journey.</p>
        </div>
      </footer>

    </div>
  );
}

export default Home;


import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  BriefcaseBusiness, User, Mail, Lock,
  Eye, EyeOff, Building2, ArrowRight
} from "lucide-react";
import "../Auth.css";

const API_URL = "https://jobportal-backend-3v7s.onrender.com/api/auth";
function Register() {
  const navigate = useNavigate();

  const [role, setRole] = useState("jobseeker");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (form.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (role === "employer" && !form.company.trim()) {
      setError("Please enter your company name.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          password: form.password,
          role: role,
          companyName: role === "employer" ? form.company.trim() : ""
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Registration failed");
      }

      setSuccess("Registration successful! Redirecting to login...");

      setForm({
        name: "",
        company: "",
        email: "",
        password: "",
        confirmPassword: ""
      });

      setTimeout(() => {
        navigate("/login");
      }, 1200);

    } catch (err) {
      setError(err.message || "Unable to connect to server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">

      <div className="auth-left register-left">
        <Link to="/" className="auth-logo">
          <span><BriefcaseBusiness size={23}/></span>
          JobSphere
        </Link>

        <div className="auth-left-content">
          <span className="auth-badge">JOIN OUR COMMUNITY</span>
          <h1>Every great career begins with one step.</h1>
          <p>
            Create your free account and discover a world of
            professional opportunities.
          </p>

          <div className="register-highlight">
            <div className="highlight-icon">
              <BriefcaseBusiness size={26}/>
            </div>
            <div>
              <h3>One platform. Endless possibilities.</h3>
              <p>Find jobs, hire talent and grow together.</p>
            </div>
          </div>
        </div>

        <div className="auth-left-footer">
          © 2026 JobSphere. All rights reserved.
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-form-container register-container">

          <Link to="/" className="mobile-auth-logo">
            <BriefcaseBusiness size={22}/> JobSphere
          </Link>

          <span className="eyebrow">GET STARTED</span>
          <h2>Create your account</h2>
          <p className="auth-subtitle">
            Join JobSphere and unlock new opportunities.
          </p>

          <form onSubmit={handleRegister}>

            <label>I want to join as</label>

            <div className="role-options register-roles">
              <button
                type="button"
                className={role === "jobseeker" ? "role-selected" : ""}
                onClick={() => setRole("jobseeker")}
              >
                <User size={20}/>
                <span>Job Seeker</span>
              </button>

              <button
                type="button"
                className={role === "employer" ? "role-selected" : ""}
                onClick={() => setRole("employer")}
              >
                <Building2 size={20}/>
                <span>Employer</span>
              </button>
            </div>

            <label htmlFor="name">
              {role === "employer" ? "Contact Person Name" : "Full Name"}
            </label>

            <div className="auth-input">
              <User size={19}/>
              <input
                id="name"
                name="name"
                placeholder="Enter your name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            {role === "employer" && (
              <>
                <label htmlFor="company">Company Name</label>
                <div className="auth-input">
                  <Building2 size={19}/>
                  <input
                    id="company"
                    name="company"
                    placeholder="Enter your company name"
                    value={form.company}
                    onChange={handleChange}
                    required
                  />
                </div>
              </>
            )}

            <label htmlFor="reg-email">Email Address</label>
            <div className="auth-input">
              <Mail size={19}/>
              <input
                id="reg-email"
                type="email"
                name="email"
                placeholder="Enter your email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <label htmlFor="reg-password">Password</label>
            <div className="auth-input">
              <Lock size={19}/>
              <input
                id="reg-password"
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Minimum 8 characters"
                value={form.password}
                onChange={handleChange}
                minLength={8}
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={19}/> : <Eye size={19}/>}
              </button>
            </div>

            <label htmlFor="confirm-password">Confirm Password</label>
            <div className="auth-input">
              <Lock size={19}/>
              <input
                id="confirm-password"
                name="confirmPassword"
                type={showConfirm ? "text" : "password"}
                placeholder="Re-enter your password"
                value={form.confirmPassword}
                onChange={handleChange}
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowConfirm(!showConfirm)}
              >
                {showConfirm ? <EyeOff size={19}/> : <Eye size={19}/>}
              </button>
            </div>

            <label className="remember-option terms-option">
              <input type="checkbox" required/>
              I agree to the Terms and Conditions.
            </label>

            {error && <p className="auth-error">{error}</p>}

            {success && (
              <p style={{ color: "green" }}>{success}</p>
            )}

            <button
              type="submit"
              className="auth-submit"
              disabled={loading}
            >
              {loading ? "Creating account..." : "Create Account"}
              {!loading && <ArrowRight size={18}/>}
            </button>

          </form>

          <p className="auth-switch">
            Already have an account?
            <Link to="/login"> Sign In</Link>
          </p>

          <Link to="/" className="back-home">
            ← Back to Home
          </Link>

        </div>
      </div>
    </div>
  );
}

export default Register;

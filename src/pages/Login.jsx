
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  BriefcaseBusiness, Eye, EyeOff, Mail, Lock,
  ArrowRight, User, ShieldCheck
} from "lucide-react";
import "../Auth.css";

const API_URL = "https://jobportal-backend-3v7s.onrender.com/api/auth";
function Login() {
  const navigate = useNavigate();

  const [role, setRole] = useState("jobseeker");
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: email.trim(),
          password,
          role
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      // Store authentication details
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      // Navigate according to account role
      if (data.user.role === "jobseeker") {
        navigate("/jobseeker-dashboard");
      } else if (data.user.role === "employer") {
        navigate("/employer-dashboard");
      } else if (data.user.role === "admin") {
        navigate("/admin-dashboard");
      } else {
        setError("Invalid account role.");
      }

    } catch (err) {
      setError(err.message || "Unable to connect to server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">

      <div className="auth-left">
        <Link to="/" className="auth-logo">
          <span><BriefcaseBusiness size={23}/></span>
          JobSphere
        </Link>

        <div className="auth-left-content">
          <span className="auth-badge">YOUR CAREER, YOUR FUTURE</span>
          <h1>Welcome back to your next big opportunity.</h1>
          <p>
            Sign in to discover opportunities, connect with employers
            and take your career to the next level.
          </p>

          <div className="auth-benefits">
            <div><span>✓</span> Discover thousands of jobs</div>
            <div><span>✓</span> Connect with top companies</div>
            <div><span>✓</span> Track your career progress</div>
          </div>
        </div>

        <div className="auth-left-footer">
          © 2026 JobSphere. All rights reserved.
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-form-container">

          <Link to="/" className="mobile-auth-logo">
            <BriefcaseBusiness size={22}/> JobSphere
          </Link>

          <span className="eyebrow">WELCOME BACK</span>
          <h2>Sign in to your account</h2>
          <p className="auth-subtitle">
            Enter your details to access your dashboard.
          </p>

          <form onSubmit={handleLogin}>

            <label>Select your account type</label>

            <div className="role-options">
              <button
                type="button"
                className={role === "jobseeker" ? "role-selected" : ""}
                onClick={() => setRole("jobseeker")}
              >
                <User size={19}/>
                <span>Job Seeker</span>
              </button>

              <button
                type="button"
                className={role === "employer" ? "role-selected" : ""}
                onClick={() => setRole("employer")}
              >
                <BriefcaseBusiness size={19}/>
                <span>Employer</span>
              </button>

              <button
                type="button"
                className={role === "admin" ? "role-selected" : ""}
                onClick={() => setRole("admin")}
              >
                <ShieldCheck size={19}/>
                <span>Admin</span>
              </button>
            </div>

            <label htmlFor="email">Email Address</label>
            <div className="auth-input">
              <Mail size={19}/>
              <input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <label htmlFor="password">Password</label>
            <div className="auth-input">
              <Lock size={19}/>
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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

            <div className="auth-extra">
              <label className="remember-option">
                <input type="checkbox"/>
                Remember me
              </label>
              <button type="button" className="forgot-link">
                Forgot password?
              </button>
            </div>

            {error && <p className="auth-error">{error}</p>}

            <button
              type="submit"
              className="auth-submit"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign In"}
              {!loading && <ArrowRight size={18}/>}
            </button>
          </form>

          <p className="auth-switch">
            Don't have an account?
            <Link to="/register"> Create Account</Link>
          </p>

          <Link to="/" className="back-home">
            ← Back to Home
          </Link>

        </div>
      </div>
    </div>
  );
}

export default Login;

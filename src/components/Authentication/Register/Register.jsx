import { useState } from "react";
import { Link } from "react-router-dom";
import "./Register.css";

import {
  ArrowLeft,
  ArrowRight,
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Sun,
  Moon,
  Zap,
  ShieldCheck,
  MapPin,
  Users,
  Check,
  Car,
} from "lucide-react";

function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [accepted, setAccepted] = useState(false);

  return (
    <div className={`register-page ${darkMode ? "dark-mode" : ""}`}>

      {/* ================= LEFT SECTION ================= */}
      <section className="register-left">

        {/* Logo */}
        <div className="brand">
          <div className="brand-icon">
            <Car size={29} strokeWidth={2.4} />
          </div>

          <div className="brand-text">
            <h2>
              Smart<span>Park</span>
            </h2>
            <p>Search. Park. Drive.</p>
          </div>
        </div>

        {/* Main Content */}
        <div className="left-content">

          <span className="eyebrow">
            JOIN SMARTPARK
          </span>

          <h1>
            Create an Account
            <br />
            for a <span>Smarter</span>
            <br />
            <span>Parking Experience.</span>
          </h1>

          <p className="left-description">
            Sign up and get access to book parking spaces, manage
            your bookings, make secure payments and more.
          </p>

          {/* Features */}
          <div className="features-grid">

            <div className="feature-item">
              <div className="feature-icon green">
                <Zap size={22} fill="currentColor" />
              </div>

              <div>
                <h4>Quick Booking</h4>
                <p>Reserve in seconds</p>
              </div>
            </div>

            <div className="feature-item">
              <div className="feature-icon blue">
                <ShieldCheck size={23} />
              </div>

              <div>
                <h4>Secure Payments</h4>
                <p>100% safe & secure</p>
              </div>
            </div>

            <div className="feature-item">
              <div className="feature-icon purple">
                <MapPin size={23} />
              </div>

              <div>
                <h4>Wide Coverage</h4>
                <p>Across major cities</p>
              </div>
            </div>

            <div className="feature-item">
              <div className="feature-icon yellow">
                <Users size={22} />
              </div>

              <div>
                <h4>Manage Easily</h4>
                <p>All in one place</p>
              </div>
            </div>

          </div>

        </div>

       

       

      </section>


      {/* ================= RIGHT SECTION ================= */}
      <section className="register-right">

        {/* Top Bar */}
        <div className="top-bar">

          <Link to="/" className="back-home">
  <ArrowLeft size={19} />
  <span>Back to Home</span>
</Link>

          {/* Theme Switch */}
          <div className="theme-switch">

            <button
              className={!darkMode ? "active" : ""}
              onClick={() => setDarkMode(false)}
            >
              <Sun size={18} />
              <span>Light</span>
            </button>

            <button
              className={darkMode ? "active" : ""}
              onClick={() => setDarkMode(true)}
            >
              <Moon size={18} />
              <span>Dark</span>
            </button>

          </div>

        </div>


        {/* Register Card */}
        <div className="register-card">

          <div className="form-heading">

            <h2>
              Create Your <span>Account</span>
            </h2>

            <p>
              Join SmartPark and start your smarter parking
              journey today.
            </p>

          </div>


          <form>

            {/* Name + Email */}
            <div className="form-row">

              <div className="form-group">

                <label>Full Name</label>

                <div className="input-wrapper">

                  <User size={20} />

                  <input
                    type="text"
                    placeholder="Enter your full name"
                  />

                </div>

              </div>


              <div className="form-group">

                <label>Email Address</label>

                <div className="input-wrapper">

                  <Mail size={20} />

                  <input
                    type="email"
                    placeholder="Enter your email"
                  />

                </div>

              </div>

            </div>


            {/* Password */}
            <div className="form-group">

              <label>Password</label>

              <div className="input-wrapper">

                <Lock size={20} />

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a strong password"
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                >
                  {showPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>

              </div>

              <small>
                Use at least 8 characters with a mix of
                letters, numbers and symbols.
              </small>

            </div>


            {/* Confirm Password */}
            <div className="form-group">

              <label>Confirm Password</label>

              <div className="input-wrapper">

                <Lock size={20} />

                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm your password"
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() =>
                    setShowConfirmPassword(
                      !showConfirmPassword
                    )
                  }
                >
                  {showConfirmPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>

              </div>

            </div>


            {/* Terms */}
            <label className="terms">

              <input
                type="checkbox"
                checked={accepted}
                onChange={(e) =>
                  setAccepted(e.target.checked)
                }
              />

              <span className="custom-checkbox">
                {accepted && <Check size={14} />}
              </span>

              <span className="terms-text">
                I agree to the{" "}
                <a href="#">Terms & Conditions</a>
                {" "}and{" "}
                <a href="#">Privacy Policy</a>
              </span>

            </label>


            {/* Create Account */}
            <button
              type="submit"
              className="create-account-btn"
              disabled={!accepted}
            >
              <span>Create Account</span>
              <ArrowRight size={21} />
            </button>


            {/* Divider */}
            <div className="divider">
              <span></span>
              <p>OR SIGN UP WITH</p>
              <span></span>
            </div>


            {/* Social Login */}
            <div className="social-buttons">

              <button type="button" className="social-btn">

                <span className="google-icon">
                  G
                </span>

                <span>Continue with Google</span>

              </button>


              <button type="button" className="social-btn">

                <span className="apple-icon">
                  
                </span>

                <span>Continue with Apple</span>

              </button>

            </div>


            {/* Login */}
            <p className="login-text">
              Already have an account?{" "}
              <Link to="/login">
  Login Now
</Link>
            </p>


            {/* Security */}
            <div className="security-box">

              <div className="security-icon">
                <ShieldCheck size={27} />
              </div>

              <div>
                <strong>
                  Your data is 100% secure with us.
                </strong>

                <p>
                  We never share your personal information.
                </p>
              </div>

            </div>

          </form>

        </div>

      </section>

    </div>
  );
}

export default Register;
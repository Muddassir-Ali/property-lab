import React from "react";
import { Link } from "react-router-dom";
import propertyLabIcon from "../assets/Final logo.png";

function PrivacyPolicy() {
  return (
    <>
      <nav className="about-navbar">
        <Link className="logo" to="/">
          <img
            src={propertyLabIcon}
            alt="Property Lab logo"
            className="logo-icon"
          />
          Property <b>Lab</b>
        </Link>

        <div className="about-nav-links">
          <Link to="/">Home</Link>
          <Link to="/properties">Properties</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/payment-plan">Project SQ10</Link>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </div>
      </nav>

      <div className="privacy-policy-page">
        <div className="privacy-policy-container">

          <h1>Privacy Policy</h1>
          <p className="privacy-last-updated">
            Last Updated: December 4, 2026
          </p>

          <section>
            <h2>1. Introduction</h2>
            <p>
              Welcome to Property Lab. We respect your privacy and are
              committed to protecting the personal information you share
              with us through our website.
            </p>
            <p>
              This Privacy Policy explains what information we may collect,
              how we use it, and how we protect it when you visit or interact
              with our website.
            </p>
          </section>

          <section>
            <h2>2. Information We Collect</h2>
            <p>We may collect the following information when you use our website:</p>
            <ul>
              <li><b>Personal Information:</b> Your name, email address, phone number, and other details you provide through registration or contact forms.</li>
              <li><b>Property Information:</b> Details about properties you submit for sale, rent, or other real estate inquiries.</li>
              <li><b>Account Information:</b> Information required to create and manage your Property Lab account.</li>
              <li><b>Communication Information:</b> Messages and inquiries you send through our contact forms or WhatsApp.</li>
            </ul>
          </section>

          <section>
            <h2>3. How We Use Your Information</h2>
            <p>We may use the information collected to:</p>
            <ul>
              <li>Respond to your property inquiries.</li>
              <li>Connect buyers, sellers, and potential clients.</li>
              <li>Process property listings and seller submissions.</li>
              <li>Manage user accounts.</li>
              <li>Improve our website and services.</li>
              <li>Communicate important updates related to your inquiries.</li>
            </ul>
          </section>

          <section>
            <h2>4. Sharing of Information</h2>
            <p>
              Property Lab does not sell personal information to third parties.
            </p>
            <p>
              We may share relevant information when necessary to respond to
              your inquiries, facilitate real estate services, operate our
              website, or comply with applicable legal requirements.
            </p>
          </section>

          <section>
            <h2>5. Data Security</h2>
            <p>
              We take reasonable measures to protect the information submitted
              through our website against unauthorized access, alteration,
              disclosure, or misuse.
            </p>
            <p>
              However, no method of online transmission or electronic storage
              can be guaranteed to be completely secure.
            </p>
          </section>

          <section>
            <h2>6. Cookies and Website Technologies</h2>
            <p>
              Our website or its hosting and service providers may use cookies
              or similar technologies to support website functionality,
              improve performance, and understand website usage.
            </p>
            <p>You can manage cookies through your browser settings.</p>
          </section>

          <section>
            <h2>7. Third-Party Services</h2>
            <p>
              Our website may use third-party services for hosting, database
              management, email communication, or external links such as WhatsApp.
            </p>
            <p>
              These services may process information according to their own
              privacy policies and terms.
            </p>
          </section>

          <section>
            <h2>8. Your Privacy Rights</h2>
            <p>
              You may contact Property Lab to request information about the
              personal data you have provided, request corrections, or ask
              about the deletion of your information, subject to applicable
              legal requirements.
            </p>
          </section>

          <section>
            <h2>9. Changes to This Privacy Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. Any changes
              will be published on this page with an updated revision date.
            </p>
          </section>

          <section>
            <h2>10. Contact Us</h2>
            <p>
              If you have any questions about our Privacy Policy or how your
              information is handled, please contact us: +92 335 3230963
            </p>
            <p><b>Property Lab</b></p>
            <p>
              <b>Address:</b> Suite D-3, Naveed Cottages, Block-17,
              Gulistan-e-Johar, Karachi, Pakistan.
            </p>
          </section>

        </div>
      </div>

<footer className="footer">
        <div className="footer-brand">
          <a className="logo" href="#home">
            <img
              src={propertyLabIcon}
              alt="Property Lab logo"
              className="logo-icon"
            />
            Property <b>Lab</b>
          </a>
      
          <p className="footer-tagline">
            <b>Real Estate Consultant & Advisor</b>
          </p>
        </div>
      
        <p className="footer-address privacy-footer-address">
          Suite D-3, Naveed Cottages Block-17 Gulistan-e-Johar, Karachi.
        </p>
      
        <small>© 2026 Property Lab · Real Estate Website</small>
        <a className="footer-home-link" href="/">
           Back to Home
        </a>
        <button
        className="footer-back-top"
        onClick={() =>
          window.scrollTo({
            top: 0,
            behavior: "smooth"
          })
        }
      >
        Back to top ↑
      </button>
<a className="footer-terms-link" href="/terms-conditions">
  Terms &amp; Conditions
</a>

</footer>
      
    </>
  );
}

export default PrivacyPolicy;

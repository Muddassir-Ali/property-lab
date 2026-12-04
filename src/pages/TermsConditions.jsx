import React from "react";
import { Link } from "react-router-dom";
import propertyLabIcon from "../assets/Final logo.png";

function TermsConditions() {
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
          <h1>Terms &amp; Conditions</h1>

          <p className="privacy-last-updated">
            Last Updated: December 5, 2026
          </p>

          <section>
            <h2>1. Introduction</h2>
            <p>
              Welcome to Property Lab. These Terms &amp; Conditions govern
              your access to and use of the Property Lab website and its
              services. By accessing or using our website, you agree to
              comply with these terms.
            </p>
          </section>

          <section>
            <h2>2. Acceptance of Terms</h2>
            <p>
              By visiting, registering, or using any feature of our website,
              you acknowledge that you have read and understood these
              Terms &amp; Conditions. If you do not agree with these terms,
              please discontinue using the website.
            </p>
          </section>

          <section>
            <h2>3. Website Usage</h2>
            <p>
              You agree to use Property Lab only for lawful purposes and
              in a responsible manner. You must not use the website in a
              way that may damage, disrupt, or interfere with its operation
              or other users' access.
            </p>
          </section>

          <section>
            <h2>4. User Registration &amp; Accounts</h2>
            <p>
              Users may need to create an account to access certain
              website features. You are responsible for providing accurate
              information and keeping your login credentials secure.
            </p>
            <p>
              You should notify Property Lab if you become aware of
              unauthorized access to your account.
            </p>
          </section>

          <section>
            <h2>5. Property Listings</h2>
            <p>
              Property information submitted to or displayed on our website
              should be accurate, complete, and up to date. This includes
              property descriptions, prices, locations, photographs, and
              other relevant details.
            </p>
            <p>
              Property Lab reserves the right to review, update, reject,
              or remove listings where necessary.
            </p>
          </section>

          <section>
            <h2>6. Buyer Responsibilities</h2>
            <p>
              Buyers and prospective tenants should independently verify
              property details, ownership, documentation, pricing, location,
              and availability before making any decision or commitment.
            </p>
            <p>
              Users are encouraged to conduct appropriate inspections and
              seek professional advice where necessary.
            </p>
          </section>

          <section>
            <h2>7. Seller Responsibilities</h2>
            <p>
              Sellers must provide truthful property information and
              ensure that they are legally authorized to advertise or
              submit the property.
            </p>
            <p>
              Sellers must not submit misleading descriptions, false
              photographs, inaccurate prices, or information that
              infringes the rights of others.
            </p>
          </section>

          <section>
            <h2>8. Property Information Disclaimer</h2>
            <p>
              Property details displayed on the website may be provided
              by property owners, sellers, or other sources. Although
              reasonable efforts may be made to maintain accurate
              information, Property Lab does not guarantee that every
              listing is complete, current, or error-free.
            </p>
            <p>
              Property availability, prices, and other details may change
              without prior notice.
            </p>
          </section>

          <section>
            <h2>9. Payments &amp; Transactions</h2>
            <p>
              Any property purchase, rental agreement, deposit, or other
              transaction must be subject to the terms agreed upon by
              the relevant parties.
            </p>
            <p>
              Users should verify payment instructions, documentation,
              and transaction details directly with the relevant parties
              before transferring money or signing any agreement.
            </p>
          </section>

          <section>
            <h2>10. Prohibited Activities</h2>
            <p>You must not use Property Lab to:</p>
            <ul>
              <li>Submit fake or misleading property listings.</li>
              <li>Provide false or fraudulent information.</li>
              <li>Impersonate another person or organization.</li>
              <li>Attempt unauthorized access to user accounts or systems.</li>
              <li>Distribute harmful content or misuse website features.</li>
              <li>Violate applicable laws or the rights of others.</li>
            </ul>
          </section>

          <section>
            <h2>11. Limitation of Liability</h2>
            <p>
              To the extent permitted by applicable law, Property Lab
              shall not be responsible for losses arising from inaccurate
              third-party property information, changes in property
              availability, or independent transactions between users
              and other parties.
            </p>
            <p>
              Nothing in these terms excludes any liability that cannot
              legally be excluded under applicable law.
            </p>
          </section>

          <section>
            <h2>12. Changes to Terms &amp; Contact Information</h2>
            <p>
              Property Lab may update these Terms &amp; Conditions from
              time to time. Updated terms will be published on this page
              with a revised date.
            </p>
            <p>
              If you have questions about these terms, you can contact us
              at +92 335 3230963.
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
          <a className="logo" href="/">
            <img
              src={propertyLabIcon}
              alt="Property Lab logo"
              className="logo-icon"
            />
            Property <b>Lab</b>
          </a>

          <p className="footer-tagline">
            <b>Real Estate Consultant &amp; Advisor</b>
          </p>
        </div>

        <p className="footer-address">
          Suite D-3, Naveed Cottages Block-17 Gulistan-e-Johar, Karachi.
        </p>

        <small>© 2026 Property Lab · Real Estate Website</small>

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

        <a className="footer-privacy-link" href="/privacy-policy">
          Privacy Policy
        </a>

<a className="footer-terms-link" href="/terms-conditions">
  Back to Home
</a>
      </footer>
    </>
  );
}

export default TermsConditions;

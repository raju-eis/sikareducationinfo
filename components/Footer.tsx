import Link from "next/link";
import { SITE_EMAIL } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-column">
            <h2 className="footer-heading">About</h2>
            <p className="footer-text">
              SikarEducationInfo.com is your trusted platform for verified education updates. We provide accurate
              information about schools, admissions and education in Sikar district to help parents and
              students make informed decisions.
            </p>
          </div>

          <div className="footer-column">
            <h2 className="footer-heading">Quick Links</h2>
            <ul className="footer-links">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/blog/best-cbse-schools-in-sikar">Schools in Sikar</Link>
              </li>
              <li>
                <Link href="/blog/sikar-school-admissions-faq">Admissions</Link>
              </li>
              <li>
                <Link href="/blog">All guides</Link>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </div>

          <div className="footer-column">
            <h2 className="footer-heading">Contact Info</h2>
            <ul className="footer-contact">
              <li>
                <span className="footer-icon" aria-hidden="true">
                  📞
                </span>
                {/* TODO: confirm phone number - source has 11 digits after +91, not a valid Indian number. Kept out of structured data. */}
                <a href="tel:+9163633568500">+91 6363 356 8500</a>
              </li>
              <li>
                <span className="footer-icon" aria-hidden="true">
                  ✉️
                </span>
                <a href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">© 2026 SikarEducationInfo.com. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

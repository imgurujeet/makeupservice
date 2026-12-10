import { ShieldCheck } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand-col">
            <a href="#" className="footer__brand" aria-label="Sajna Studio Home">
              <span className="footer__mark" aria-hidden="true" />
              <span className="footer__wordmark">sajna</span>
            </a>
            <p className="footer__tagline">
              Soft, glowing, sweat-proof bridal makeup and trained wedding reception &amp;
              service staff across Patna, Bihar.
            </p>
            <div className="footer__badge">
              <ShieldCheck size={15} strokeWidth={1.6} />
              <span>100% Sanitized Kits · Original Luxury Brands</span>
            </div>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading">Packages</h3>
            <ul className="footer__list">
              <li><a href="#services">Bridal &amp; Groom Makeup</a></li>
              <li><a href="#services">Haldi, Mehendi &amp; Sangeet</a></li>
              <li><a href="#services">Party &amp; Family Makeup</a></li>
              <li><a href="#services">Reception Girls &amp; Service Staff</a></li>
            </ul>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading">Studio</h3>
            <ul className="footer__list">
              <li><a href="#promise">Hygiene &amp; Standards</a></li>
              <li><a href="#process">How We Work</a></li>
              <li><a href="#faq">Common Questions</a></li>
              <li><a href="#book">General Enquiry</a></li>
            </ul>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading">Location</h3>
            <ul className="footer__list footer__list--muted">
              <li>Serving All Over Patna</li>
              <li>Home &amp; Hotel Visits</li>
              <li>Banquet &amp; Lawn Venues</li>
              <li>hello@sajna-patna.example</li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">
            © {new Date().getFullYear()} Sajna Studio. Luxury Makeup Service.
          </p>
          <div className="footer__legal">
            <a href="#promise">Hygiene Promise</a>
            <a href="#book">Bridal Booking</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

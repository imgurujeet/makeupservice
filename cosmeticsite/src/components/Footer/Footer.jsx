import { Link } from 'react-router';
import { PAGES } from '../../data/pages';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand-col">
            <Link to="/" className="footer__brand" aria-label="The Bridal Diva Home">
              <span className="footer__mark" aria-hidden="true" />
              <span className="footer__wordmark">The Bridal Diva</span>
            </Link>
            <p className="footer__tagline">
              Bridal makeup, event staff &amp; entertainers across Patna.
            </p>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading">Links</h3>
            <ul className="footer__list">
              {PAGES.map((page) => (
                <li key={page.path}>
                  <Link to={page.path}>{page.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading">Contact</h3>
            <ul className="footer__list footer__list--muted">
              <li>Patna, Bihar</li>
              <li>
                <a href="https://wa.me/918228946317" target="_blank" rel="noreferrer">
                  +91 82289 46317
                </a>
              </li>
              <li>
                <a href="mailto:hello@thebridaldiva.com">hello@thebridaldiva.com</a>
              </li>
            </ul>
          </div>
        </div>

        <blockquote className="footer__quote-block">
          <p className="display-title footer__quote">
            “Beauty begins the moment you{' '}
            <span className="footer__quote-gold">decide to be yourself.”</span>
          </p>
          <footer className="footer__quote-author">— Coco Chanel</footer>
        </blockquote>

        <div className="footer__bottom">
          <p className="footer__copy">© {new Date().getFullYear()} The Bridal Diva</p>
        </div>
      </div>
    </footer>
  );
}

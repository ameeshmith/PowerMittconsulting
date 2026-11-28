import BrandMark from '../Brand/BrandMark';
import { Link } from 'react-router-dom';
import { getAssetUrl } from '../../utils/assetPath';
import { MapPin, Mail } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__mark" aria-hidden="true">
        <BrandMark />
      </div>
      <div className="footer__inner container container--wide">
        <div className="footer__grid">
          {/* Brand Column */}
          <div className="footer__brand-col">
            <Link to="/" className="footer__brand" aria-label="PowerMitt Consulting Home">
              <img
                src={getAssetUrl('/assets/images/logo-light.png')}
                alt="PowerMitt Consulting"
                className="footer__logo"
              />
            </Link>
            <p className="footer__tagline">
              Independent power systems and energy transition engineering, from Perth to the grid and the site.
            </p>
            <div className="footer__contact-info">
              <span className="footer__contact-item">
                <MapPin size={14} className="footer__contact-icon" />
                Perth, Western Australia
              </span>
              <a href="mailto:info@powermitt.com.au" className="footer__contact-item">
                <Mail size={14} className="footer__contact-icon" />
                info@powermitt.com.au
              </a>
            </div>
          </div>

          {/* Services */}
          <div className="footer__col">
            <h4 className="footer__heading">Services</h4>
            <ul className="footer__links">
              <li><Link to="/services/power-systems">Electrical Power Systems</Link></li>
              <li><Link to="/services/energy-transition">Renewable Energy & Decarbonisation</Link></li>
              <li><Link to="/services/carbon-capture">Carbon Capture & Storage</Link></li>
              <li><Link to="/services/industrial-infrastructure">Industrial & Mining Infrastructure</Link></li>
              <li><Link to="/services/owners-engineering">Owner's Engineering</Link></li>
            </ul>
          </div>

          {/* Industries */}
          <div className="footer__col">
            <h4 className="footer__heading">Industries</h4>
            <ul className="footer__links">
              <li><Link to="/industries/oil-gas">Oil & Gas</Link></li>
              <li><Link to="/industries/mining-resources">Mining & Resources</Link></li>
              <li><Link to="/industries/energy-utilities">Energy & Utilities</Link></li>
              <li><Link to="/industries/industrial">Industrial Infrastructure</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div className="footer__col">
            <h4 className="footer__heading">Company</h4>
            <ul className="footer__links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/projects">Projects & Experience</Link></li>
              <li><Link to="/insights">Engineering Insights</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© {new Date().getFullYear()} PowerMitt Consulting Pty Ltd. All rights reserved.</p>
          <p className="footer__subtext">Specialist Power Systems Consultancy · Perth, WA</p>
        </div>
      </div>
    </footer>
  );
}

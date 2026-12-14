import { useNavigate } from 'react-router-dom';
import img from '../images/iqra.webp';

export function SiteFooter() {
  const navigate = useNavigate();

  return (
    <footer className="site-footer">
      <div className="site-footer-pattern" />
      <div className="site-footer-inner">
        <div className="footer-col footer-brand">
          <div className="footer-brand-row">
            <img src={img} alt="Iqra Foundation logo" className="footer-logo" />
            <span className="footer-brand-title">Iqra Foundation</span>
          </div>
          <p className="footer-tagline">
            Making traditional Islamic education accessible — one student, one class at a time.
          </p>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Explore</h4>
          <button className="footer-link" onClick={() => navigate('/about')}>About Us</button>
          <button className="footer-link" onClick={() => navigate('/courses')}>Courses &amp; Services</button>
          <button className="footer-link" onClick={() => navigate('/registration')}>Registration</button>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Programs</h4>
          <button className="footer-link" onClick={() => navigate('/maktab-online')}>Maktab Online</button>
          <button className="footer-link" onClick={() => navigate('/arabic-1')}>Arabic I &amp; II</button>
          <button className="footer-link" onClick={() => navigate('/fiqh-1')}>Fiqh I &amp; II</button>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Join Us</h4>
          <p className="footer-text">
            Have a question before you register? Reach out and we'll follow up shortly.
          </p>
          <button className="register-btn footer-cta" onClick={() => navigate('/registration')}>
            Register Now
          </button>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Iqra Foundation. All rights reserved.</span>
      </div>
    </footer>
  );
}

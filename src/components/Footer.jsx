import { Link } from 'react-router-dom'
import icon from '/assets/icon_256.png'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="b">
              <span className="ic"><img src={icon} alt="" /></span>
              <span className="t">
                <b>Cedar ISP</b>
                <span>Desktop · v1.0</span>
              </span>
            </div>
            <p className="blurb">
              A complete ISP management suite for small providers. Subscribers,
              invoices, POS, network map and WhatsApp blasts — in one offline
              Windows app.
            </p>
          </div>

          <div className="footer-col">
            <h4>Product</h4>
            <ul>
              <li><Link to="/features">Features</Link></li>
              <li><Link to="/pricing">Pricing</Link></li>
              <li><Link to="/download">Download</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Resources</h4>
            <ul>
              <li><a href="#">Operator's guide</a></li>
              <li><a href="#">Admin panel</a></li>
              <li><a href="#">License server</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/contact">Sales · WhatsApp</Link></li>
              <li><Link to="/contact">Custom builds</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="l"><i /> CEDAR ISP · © 2026 · BEIRUT BUILT</div>
          <div className="r">
            <span>v1.0.0</span>
            <span>WIN x64</span>
            <span>ASIA/BEIRUT</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

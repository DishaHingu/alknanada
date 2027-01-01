import { Link } from "react-router-dom";
import "./SiteFooter.css";

const footerGroups = [
  { title: "Services", links: [["Schedule an Appointment", "/appointment"], ["Request Assistance", "/assistance"], ["Subscribe to Newsletters", "/#newsletter"], ["Explore our Catalogs", "/catalogs"]] },
  { title: "Legal Terms", links: [["Terms of Use", "/legal/terms"], ["Privacy Policy", "/legal/privacy"], ["Cookie Notice", "/legal/cookies"], ["Accessibility", "/legal/accessibility"]] }
];

// Add The Jewel by Ajay's own profiles here, for example:
// { label: "Instagram", href: "https://www.instagram.com/your-account/", Icon: Instagram }
const socialLinks = [];

const exploreLinks = [
  ["High Jewelry", "/high-jewelry"],
  ["Fine Jewelry", "/fine-jewelry"],
  ["Engagement and Bridal", "/engagement-bridal"],
  ["Our Story", "/the-house"]
];

export default function SiteFooter() {
  return (
    <footer className="hw-site-footer">
      <div className="hw-footer-shell">
        <div className="hw-footer-brand">
          <Link to="/"><img src="/home/logo-white.png" alt="The Jewel by Ajay home" /></Link>
          <p>Diamond jewelry for life's most meaningful moments.</p>
        </div>

        <div className="hw-footer-columns">
          {footerGroups.map((group) => (
            <div className="hw-footer-group" key={group.title}>
              <h2>{group.title}</h2>
              {group.links.map(([label, to]) => <Link to={to} key={label}>{label}</Link>)}
            </div>
          ))}
          <div className="hw-footer-group">
            <h2>Explore</h2>
            {exploreLinks.map(([label, to]) => <Link to={to} key={label}>{label}</Link>)}
          </div>
          {socialLinks.length > 0 && <div className="hw-footer-group hw-footer-follow">
            <h2>Follow Us</h2>
            <div className="hw-social-links">
              {socialLinks.map(({ label, href, Icon }) => <a href={href} aria-label={label} target="_blank" rel="noreferrer" key={label}><Icon size={20} /></a>)}
            </div>
          </div>}
        </div>

        <div className="hw-footer-bottom">
          <span>The Jewel by Ajay</span>
        </div>
      </div>
    </footer>
  );
}

import { Link } from "react-router-dom";
import "./SiteFooter.css";
import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react";

const footerGroups = [
  { title: "Services", links: [["Schedule an Appointment", "/appointment"], ["Request Assistance", "/assistance"], ["Subscribe to Newsletters", "/#newsletter"], ["Explore our Catalogs", "/catalogs"], ["Salon Locator", "/salon-locator"]] },
  { title: "Corporate", links: [["Careers", "/the-house/careers"], ["Philanthropy", "/the-house/philanthropy"]] },
  { title: "Legal Terms", links: [["Terms of Use", "/legal/terms"], ["Privacy Policy", "/legal/privacy"], ["Cookie Notice", "/legal/cookies"], ["Supply Chain", "/legal/supply-chain"], ["Accessibility", "/legal/accessibility"]] }
];

const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/harrywinston/", Icon: Instagram },
  { label: "Facebook", href: "https://www.facebook.com/harrywinston/", Icon: Facebook },
  { label: "YouTube", href: "https://www.youtube.com/user/harrywinston", Icon: Youtube },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/harry-winston/", Icon: Linkedin }
];

const exploreLinks = [
  ["New York Collection by Harry Winston", "/collections/new-york"],
  ["Diamond Jewelry & Luxury Watches", "/fine-jewelry"],
  ["Legacy, Craftsmanship and Rare Jewel Heritage", "/the-house"]
];

export default function SiteFooter() {
  return (
    <footer className="hw-site-footer">
      <div className="hw-footer-shell">
        <div className="hw-footer-brandbar">
          <Link to="/" aria-label="The Jewel by Ajay home">THE JEWEL BY AJAY</Link>
          <img className="hw-ajay-logo" src="/jewel-by-ajay-logo.png" alt="The Jewel by Ajay" />
        </div>

        <div className="hw-footer-language">
          <span>Change Language :</span>
          <span className="hw-footer-language-current">ENGLISH</span>
        </div>

        <div className="hw-footer-columns">
          {footerGroups.map((group) => (
            <div className="hw-footer-group" key={group.title}>
              <h2>{group.title}</h2>
              {group.links.map(([label, to]) => <Link to={to} key={label}>{label}</Link>)}
            </div>
          ))}
          <div className="hw-footer-group hw-footer-follow">
            <h2>Follow Us</h2>
            <div className="hw-social-links">
              {socialLinks.map(({ label, href, Icon }) => <a href={href} aria-label={label} target="_blank" rel="noreferrer" key={label}><Icon size={20} /></a>)}
            </div>
          </div>
        </div>

        <div className="hw-footer-explore">
          <h2>Explore More</h2>
          <div>{exploreLinks.map(([label, to]) => <Link to={to} key={label}>{label}</Link>)}</div>
        </div>

        <div className="hw-footer-bottom">
          <span>The Jewel by Ajay</span>
          <span>ICP number 沪ICP备17030601号-1</span>
        </div>
      </div>
    </footer>
  );
}

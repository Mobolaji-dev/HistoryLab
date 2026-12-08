import '../../styles/footer/FooterLinks.css';

const FOOTER_LINKS = [
  { label: 'Collections', href: '#collections' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Get early access', href: '#early-access' },
];

/**
 * Footer navigation links pointing to each landing-page section.
 */
export default function FooterLinks() {
  return (
    <nav className="footer-links" aria-label="Footer">
      <ul className="footer-links__list">
        {FOOTER_LINKS.map((item) => (
          <li key={item.href}>
            <a href={item.href} className="footer-links__link">
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

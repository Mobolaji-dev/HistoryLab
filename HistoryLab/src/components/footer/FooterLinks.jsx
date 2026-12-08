import { getVisibleFaqItems } from '../../utils/getVisibleFaqItems';
import '../../styles/footer/FooterLinks.css';

const BASE_FOOTER_LINKS = [
  { label: 'Collections', href: '#collections' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Get early access', href: '#early-access' },
];

/**
 * Footer navigation links, hiding the FAQ anchor whenever the FAQ section
 * itself is suppressed.
 */
export default function FooterLinks() {
  const hasVisibleFaq = getVisibleFaqItems().length > 0;
  const links = hasVisibleFaq
    ? BASE_FOOTER_LINKS
    : BASE_FOOTER_LINKS.filter((item) => item.href !== '#faq');

  return (
    <nav className="footer-links" aria-label="Footer">
      <ul className="footer-links__list">
        {links.map((item) => (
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

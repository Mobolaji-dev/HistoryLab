import { useEffect } from 'react';
import { siteInfo } from '../../data/siteInfo';
import FooterLinks from './FooterLinks';
import '../../styles/footer/Footer.css';

let hasWarnedMissingPrivacy = false;

/**
 * Site footer with brand wordmark, conditional section links, optional
 * contact/social column, double-rule diamond divider, and legal/top links.
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();
  const hasContact = Boolean(siteInfo.contactEmail);
  const hasSocials =
    Array.isArray(siteInfo.socials) && siteInfo.socials.length > 0;
  const showContactColumn = hasContact || hasSocials;
  const hasLegalLinks = Boolean(siteInfo.privacyUrl || siteInfo.termsUrl);

  useEffect(() => {
    if (
      import.meta.env.DEV &&
      !siteInfo.privacyUrl &&
      !hasWarnedMissingPrivacy
    ) {
      hasWarnedMissingPrivacy = true;
      console.warn(
        'No privacy policy link set. Add one before collecting emails.'
      );
    }
  }, []);

  const gridClasses = ['site-footer__columns'];
  if (showContactColumn) {
    gridClasses.push('site-footer__columns--three');
  }

  return (
    <footer className="site-footer" data-theme="dark">
      <div className="site-footer__container">
        <div className={gridClasses.join(' ')}>
          <div className="site-footer__brand">
            <div className="site-footer__brand-lockup">
              <img
                className="site-footer__icon"
                src={`${import.meta.env.BASE_URL}historylab_app_icon.svg`}
                alt=""
                width={40}
                height={40}
                loading="lazy"
                decoding="async"
              />
              <p className="site-footer__wordmark">HistoryLab</p>
            </div>
            <p className="site-footer__tagline">
              Read history in its own words.
            </p>
          </div>

          <div className="site-footer__nav-col">
            <FooterLinks />
          </div>

          {showContactColumn && (
            <div className="site-footer__contact-col">
              {hasContact && (
                <p className="site-footer__contact-item">
                  <a
                    href={`mailto:${siteInfo.contactEmail}`}
                    className="site-footer__link"
                  >
                    {siteInfo.contactEmail}
                  </a>
                </p>
              )}

              {hasSocials && (
                <ul className="site-footer__social-list">
                  {siteInfo.socials.map((social) => (
                    <li key={social.href}>
                      <a href={social.href} className="site-footer__link">
                        {social.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        <div className="site-footer__divider" aria-hidden="true">
          <span className="site-footer__diamond" />
        </div>

        <div className="site-footer__bottom">
          <p className="site-footer__copyright">
            &copy; {currentYear} HistoryLab
          </p>

          <div className="site-footer__bottom-links">
            {hasLegalLinks && (
              <div className="site-footer__legal">
                {siteInfo.privacyUrl && (
                  <a href={siteInfo.privacyUrl} className="site-footer__link">
                    Privacy
                  </a>
                )}
                {siteInfo.termsUrl && (
                  <a href={siteInfo.termsUrl} className="site-footer__link">
                    Terms
                  </a>
                )}
              </div>
            )}

            <a href="#top" className="site-footer__link">
              Back to the top
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

import {
  InstagramIcon,
  FacebookIcon,
  YouTubeIcon,
  TikTokIcon,
} from './Icons';

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__content">
        <div className="footer__contact">
          <span className="footer__title">Contact Liga Studenților • Departamentul IT</span>
          <span className="footer__meta">
            contact@vlogit.ro &nbsp;•&nbsp; Splaiul Independenței 313, Regie, București
          </span>
        </div>

        <div className="footer__socials" aria-label="Rețele sociale">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="footer__social-btn"
            aria-label="Instagram"
          >
            <InstagramIcon size={34} />
          </a>
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noreferrer"
            className="footer__social-btn"
            aria-label="Facebook"
          >
            <FacebookIcon size={34} />
          </a>
          <a
            href="https://youtube.com"
            target="_blank"
            rel="noreferrer"
            className="footer__social-btn"
            aria-label="YouTube"
          >
            <YouTubeIcon size={38} />
          </a>
          <a
            href="https://tiktok.com"
            target="_blank"
            rel="noreferrer"
            className="footer__social-btn"
            aria-label="TikTok"
          >
            <TikTokIcon size={34} />
          </a>
        </div>
      </div>
    </footer>
  );
}

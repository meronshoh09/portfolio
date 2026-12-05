import { person, links } from '../data/siteData'
import { InstagramIcon, TelegramIcon } from './Icons'

export default function Footer() {
  const hasTelegram = Boolean(links.telegram)
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">{person.name}</div>
        <p className="footer__role">{person.footerRole}</p>
        <div className="footer__social">
          <a href={links.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><InstagramIcon size={22} /></a>
          {hasTelegram ? (
            <a href={links.telegram} target="_blank" rel="noopener noreferrer" aria-label="Telegram"><TelegramIcon size={22} /></a>
          ) : (
            <span aria-label="Telegram (tez orada)" title="Telegram tez orada" className="is-disabled"><TelegramIcon size={22} /></span>
          )}
        </div>
        <p className="footer__copy">Copyright © 2026 Axadov Abdulbosit. All Rights Reserved.</p>
      </div>
    </footer>
  )
}

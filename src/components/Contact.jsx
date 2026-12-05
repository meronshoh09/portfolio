import { contact, links } from '../data/siteData'
import { InstagramIcon, TelegramIcon } from './Icons'
import useReveal from '../hooks/useReveal'

export default function Contact() {
  const [ref, visible] = useReveal()
  const hasTelegram = Boolean(links.telegram)
  return (
    <section id="contact" className="contact">
      <div className="contact__glow" aria-hidden="true" />
      <div className={`container contact__inner reveal ${visible ? 'is-visible' : ''}`} ref={ref}>
        <p className="eyebrow">Contact</p>
        <h2 className="contact__title">{contact.title}</h2>
        <span className="gold-line" aria-hidden="true" />
        <p className="contact__text">{contact.text}</p>
        <div className="contact__actions">
          <a className="btn btn--gold" href={links.instagram} target="_blank" rel="noopener noreferrer">
            <InstagramIcon /> Instagram
          </a>
          {hasTelegram ? (
            <a className="btn btn--ghost" href={links.telegram} target="_blank" rel="noopener noreferrer">
              <TelegramIcon /> Telegram
            </a>
          ) : (
            <span className="btn btn--ghost is-disabled" role="link" aria-disabled="true" title="Telegram havolasi tez orada qo'shiladi">
              <TelegramIcon /> Telegram <small>(tez orada)</small>
            </span>
          )}
        </div>
      </div>
    </section>
  )
}

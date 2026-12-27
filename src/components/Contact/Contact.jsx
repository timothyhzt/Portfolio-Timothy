import PuzzleDetailPage from '../Transition/PuzzleDetailPage';
import contact from '../../data/contact.json';

function Contact() {
  const email = contact.email?.trim();
  const resumeUrl = contact.resumeUrl?.trim();
  const visibleLinks = contact.links?.filter((link) => {
    if (link?.id === 'resume') return Boolean(resumeUrl);
    if (!link?.url?.trim()) return false;
    return true;
  }) ?? [];
  const heading = Array.isArray(contact.heading)
    ? contact.heading.filter((line) => line?.trim())
    : [contact.heading?.trim()].filter(Boolean);
  const status = contact.status?.enabled
    && (contact.status.label?.trim() || contact.status.text?.trim())
    ? contact.status
    : null;

  return (
    <PuzzleDetailPage
      pieceId="contact"
      eyebrow={`${contact.sectionNumber} / ${contact.label}`}
      title={heading.map((line, index) => (
        <span className="contact-heading-line" key={`${line}-${index}`}>{line}</span>
      ))}
      intro={contact.intro}
      tone="navy"
    >
      <div className="contact-layout">
        <div className="contact-primary">
          {email && (
            <section className="contact-email" aria-labelledby="contact-email-label">
              <p id="contact-email-label" className="contact-email__label">Email</p>
              <a
                className="contact-email__link"
                href={`mailto:${email}`}
                aria-label={`Email ${contact.name} at ${email}`}
              >
                <span>{email}</span>
                <span className="contact-email__arrow" aria-hidden="true">↗</span>
              </a>
            </section>
          )}

          {status && (
            <aside className="contact-status" aria-label={status.label}>
              {status.label?.trim() && <p>{status.label}</p>}
              {status.text?.trim() && <span>{status.text}</span>}
            </aside>
          )}
        </div>

        {visibleLinks.length > 0 && (
          <nav className="contact-destinations" aria-label="Contact destinations">
            {visibleLinks.map((link, index) => (
              <a
                className="contact-destination"
                key={link.id}
                href={link.id === 'resume' ? resumeUrl : link.url}
                target={link.id === 'resume' || link.external ? '_blank' : undefined}
                rel={link.id === 'resume' || link.external ? 'noopener noreferrer' : undefined}
                style={{ '--destination-index': index }}
              >
                <span className="contact-destination__number">
                  {link.number || String(index + 1).padStart(2, '0')}
                </span>
                <span className="contact-destination__main">
                  <strong>{link.label}</strong>
                  {link.description?.trim() && <small>{link.description}</small>}
                </span>
                <span className="contact-destination__aside">
                  {link.microcopy?.trim() && <small>{link.microcopy}</small>}
                  <span aria-hidden="true">↗</span>
                </span>
              </a>
            ))}
          </nav>
        )}
      </div>
    </PuzzleDetailPage>
  );
}

export default Contact;

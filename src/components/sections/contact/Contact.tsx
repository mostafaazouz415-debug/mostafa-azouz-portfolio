import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { site } from "@/content/site";
import { Star } from "@/components/ui/Star";
import { ContactMotion } from "./ContactMotion";
import { CopyEmail, BackToTop, ContactForm } from "./ContactClient";
import { ArrowIcon, BehanceIcon, FolderIcon, GitHubIcon, LinkedInIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "./icons";

/**
 * Last chapter (ink, full bleed). Layout after the reference's "Contact me" block, without a form
 * (brief: no contact form): a details card on one side, a "write to me" card on the other with the
 * email in large type (click = copy) and LinkedIn / WhatsApp as the two main channels, then a
 * huge "Let's work" sign-off that mails Mostafa, and the page footer.
 */
export async function Contact() {
  const dict = await getDictionary();
  const locale = await getLocale();
  const t = dict.contact;
  const c = site.contact;

  const socials: { href: string; label: string; icon: ReactNode }[] = [
    { href: c.linkedin, label: t.socialNames.linkedin, icon: <LinkedInIcon /> },
    { href: c.behance, label: t.socialNames.behance, icon: <BehanceIcon /> },
    { href: c.whatsapp, label: t.socialNames.whatsapp, icon: <WhatsAppIcon /> },
    { href: c.portfolio, label: t.socialNames.portfolio, icon: <FolderIcon /> },
    { href: c.github, label: t.socialNames.github, icon: <GitHubIcon /> },
  ];

  const arrowCircle = (
    <span className="btn-circle" aria-hidden="true">
      <span className="btn-arrow btn-arrow--out">
        <ArrowIcon />
      </span>
      <span className="btn-arrow btn-arrow--in">
        <ArrowIcon />
      </span>
    </span>
  );

  return (
    <ContactMotion>
      <section id="contact" tabIndex={-1} aria-labelledby="contact-title" className="chapter chapter--contact" data-tone="dark">
        <div className="chapter-inner">
          <header className="contact-head">
            <p className="eyebrow" data-contact-fade>
              <Star className="eyebrow-star" />
              {t.label}
              <span className="eyebrow-line" aria-hidden="true" />
            </p>
            <h2 id="contact-title" className="contact-title" data-contact-fade>
              {t.title}
            </h2>
            <p className="contact-intro" data-contact-fade>
              {t.intro}
            </p>
          </header>

          <div className="contact-grid">
            {/* details card */}
            <div className="contact-card contact-card--info" data-contact-card>
              <span className="contact-glow" aria-hidden="true" />
              <p className="contact-status">
                <span className="contact-status-dot" aria-hidden="true" />
                {t.status}
              </p>
              <ul className="contact-details">
                <li>
                  <span className="contact-icon" aria-hidden="true">
                    <MailIcon />
                  </span>
                  <p className="contact-detail-label">{t.email}</p>
                  <CopyEmail email={c.email} copy={t.copy} copied={t.copied} label={t.copyLabel} />
                </li>
                <li>
                  <span className="contact-icon" aria-hidden="true">
                    <PhoneIcon />
                  </span>
                  <p className="contact-detail-label">{t.phone}</p>
                  <a className="contact-detail-value contact-ulink" href={c.phoneHref} data-cursor="hover" lang="en" dir="ltr">
                    {c.phone}
                  </a>
                </li>
                <li>
                  <span className="contact-icon" aria-hidden="true">
                    <PinIcon />
                  </span>
                  <p className="contact-detail-label">{t.location}</p>
                  <p className="contact-detail-value">{t.locationValue}</p>
                </li>
              </ul>

              <p className="contact-detail-label contact-socials-label">{t.socials}</p>
              <ul className="contact-socials">
                {socials.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noopener" aria-label={s.label} title={s.label} className="contact-social" data-cursor="hover">
                      {s.icon}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* write-to-me card */}
            <div className="contact-card contact-card--form" data-contact-card>
              <span className="contact-glow" aria-hidden="true" />
              <ContactForm email={c.email} endpoint={c.formEndpoint} accessKey={c.formKey} labels={t.form} arrow={arrowCircle} />
            </div>
          </div>

          {/* sign-off */}
          <div className="contact-signoff">
            <p className="contact-prompt" data-contact-fade>
              {t.prompt}
            </p>
            <a href={`mailto:${c.email}`} className="contact-big" aria-label={`${t.big} — ${t.bigLabel}`} data-cursor="hover">
              <span className="contact-big-line" aria-hidden="true">
                {/* Latin letters move one by one; Arabic stays one joined word */}
                {(locale === "ar" ? [t.big] : t.big.split("")).map((ch, i) => (
                  <span key={i} className="contact-big-char" style={{ "--ci": i } as CSSProperties}>
                    {ch === " " ? " " : ch}
                  </span>
                ))}
              </span>
              <span className="contact-big-arrow" aria-hidden="true">
                <ArrowIcon />
              </span>
            </a>
          </div>

          <footer className="contact-foot">
            <p>{t.rights}</p>
            {/* signature: avatar + line, opens LinkedIn */}
            <a href={c.linkedin} target="_blank" rel="noopener" className="contact-foot-made" aria-label={`${t.madeBy} — ${t.socialNames.linkedin}`} data-cursor="hover">
              <span className="contact-avatar" aria-hidden="true">
                <span className="contact-avatar-face">
                  <Image src={site.heroPhoto.src} alt="" width={site.heroPhoto.width} height={site.heroPhoto.height} sizes="96px" className="contact-avatar-img" />
                </span>
                <span className="contact-avatar-badge">
                  <LinkedInIcon />
                </span>
              </span>
              <span className="contact-foot-made-text">{t.madeBy}</span>
            </a>
            <BackToTop label={t.backToTop} />
          </footer>
        </div>
      </section>
    </ContactMotion>
  );
}

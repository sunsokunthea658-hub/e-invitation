import { useEffect, useState } from 'react';
import Reveal from './Reveal';
import { num } from '../utils';

const isConfigured = (r) => Boolean(r.webhookUrl || r.telegramUsername);

export default function Rsvp({ t, lang, w, guest }) {
  const r = w.rsvp;
  // While developing (npm run dev) the form is shown even if nothing is set up,
  // so you can preview it. On the live site it stays hidden until it is set up.
  const demo = import.meta.env.DEV && !isConfigured(r);

  const [name, setName] = useState(guest);
  const [attending, setAttending] = useState('yes');
  const [guests, setGuests] = useState(1);
  const [message, setMessage] = useState('');
  const [trap, setTrap] = useState(''); // hidden field, only bots fill it
  const [needName, setNeedName] = useState(false);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  // Pre-fill from the name typed on the cover (or from ?guest=Name).
  useEffect(() => {
    setName(guest);
  }, [guest]);

  if (!isConfigured(r) && !demo) return null;

  const summary = [
    `${w.groom.name[lang]} & ${w.bride.name[lang]} - ${t.rsvpTitle}`,
    `${t.msgName}: ${name.trim()}`,
    `${t.msgAttending}: ${attending === 'yes' ? t.attendYes : t.attendNo}`,
    attending === 'yes' ? `${t.msgGuests}: ${guests}` : null,
    message.trim() ? `${t.msgMessage}: ${message.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const telegramUrl = `https://t.me/${String(r.telegramUsername).replace(/^@/, '')}?text=${encodeURIComponent(summary)}`;

  const submit = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setNeedName(true);
      return;
    }
    setNeedName(false);

    if (trap || demo) {
      setStatus('sent'); // bots get a fake success, demo mode sends nothing
      return;
    }

    if (r.webhookUrl) {
      setStatus('sending');
      try {
        await fetch(r.webhookUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({
            time: new Date().toISOString(),
            name: name.trim(),
            attending,
            guests: attending === 'yes' ? Number(guests) : 0,
            message: message.trim(),
            lang,
          }),
        });
        setStatus('sent');
      } catch {
        setStatus('error');
      }
    } else {
      // Telegram only: open a chat with the answer already typed.
      window.open(telegramUrl, '_blank', 'noopener');
      setStatus('sent');
    }
  };

  return (
    <section id="rsvp" className="section">
      <div className="container">
        <Reveal>
          <h2 className="section-title">{t.rsvpTitle}</h2>
          <div className="divider"><i className="bi bi-heart-fill" /></div>
          <p className="text-center mb-4">{t.rsvpIntro}</p>
        </Reveal>

        <Reveal delay={150}>
          <div className="rsvp-card">
            {status === 'sent' ? (
              <div className="rsvp-done">
                <i className="bi bi-check-circle-fill" />
                <p className="mt-2">{attending === 'yes' ? t.rsvpThanksYes : t.rsvpThanksNo}</p>
                {/* {demo && (
                  <p className="demo-note">
                    Demo mode: nothing was sent. Set rsvp.webhookUrl or rsvp.telegramUsername in
                    src/data/config.js.
                  </p>
                )} */}
                {r.webhookUrl && r.telegramUsername && (
                  <a
                    className="btn btn-telegram mb-2"
                    href={telegramUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <i className="bi bi-telegram me-2" />
                    {t.rsvpTelegram}
                  </a>
                )}
                <div>
                  <button type="button" className="btn btn-link" onClick={() => setStatus('idle')}>
                    {t.rsvpAgain}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                {demo && (
                  <p className="demo-note">
                    Demo mode (only visible while developing): set rsvp.webhookUrl or
                    rsvp.telegramUsername in src/data/config.js.
                  </p>
                )}

                <div className="mb-3">
                  <label htmlFor="rsvp-name" className="form-label">
                    {t.rsvpName}
                  </label>
                  <input
                    id="rsvp-name"
                    type="text"
                    className={`form-control form-control-lg ${needName ? 'is-invalid' : ''}`}
                    value={name}
                    maxLength={60}
                    autoComplete="name"
                    placeholder={t.guestPlaceholder}
                    onChange={(e) => setName(e.target.value)}
                  />
                  {needName && <div className="invalid-feedback">{t.rsvpNameRequired}</div>}
                </div>

                <div className="mb-3">
                  <span className="form-label d-block">{t.rsvpAttend}</span>
                  <div className="d-grid gap-2">
                    <input
                      type="radio"
                      className="btn-check"
                      name="attending"
                      id="att-yes"
                      checked={attending === 'yes'}
                      onChange={() => setAttending('yes')}
                    />
                    <label className="btn btn-outline-gold" htmlFor="att-yes">
                      {t.rsvpYes}
                    </label>
                    <input
                      type="radio"
                      className="btn-check"
                      name="attending"
                      id="att-no"
                      checked={attending === 'no'}
                      onChange={() => setAttending('no')}
                    />
                    <label className="btn btn-outline-gold" htmlFor="att-no">
                      {t.rsvpNo}
                    </label>
                  </div>
                </div>

                {attending === 'yes' && (
                  <div className="mb-3">
                    <label htmlFor="rsvp-guests" className="form-label">
                      {t.rsvpGuests}
                    </label>
                    <select
                      id="rsvp-guests"
                      className="form-select"
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                    >
                      {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                        <option key={n} value={n}>
                          {num(n, lang)}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div className="mb-3">
                  <label htmlFor="rsvp-message" className="form-label">
                    {t.rsvpMessage}
                  </label>
                  <textarea
                    id="rsvp-message"
                    className="form-control"
                    rows={3}
                    maxLength={300}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>

                <input
                  type="text"
                  name="website"
                  className="d-none"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  value={trap}
                  onChange={(e) => setTrap(e.target.value)}
                />

                {status === 'error' && <div className="alert alert-danger py-2">{t.rsvpError}</div>}

                <div className="text-center">
                  <button
                    type="submit"
                    className="btn btn-gold btn-lg px-5"
                    disabled={status === 'sending'}
                  >
                    {status === 'sending' ? t.rsvpSending : t.rsvpSend}
                  </button>
                </div>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

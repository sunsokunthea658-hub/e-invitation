import { formatDate } from '../utils';

export default function Cover({ t, lang, w, guest, setGuest }) {
  const goNext = () =>
    document.getElementById('couple')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section className="cover">
      <div className="cover-frame">
        <span className="kb-corner kb-tl" />
        <span className="kb-corner kb-tr" />
        <span className="kb-corner kb-bl" />
        <span className="kb-corner kb-br" />

        <p className="kicker">{t.title}</p>

        <h1 className="names script">
          {w.groom.name[lang]} <span className="amp">&amp;</span> {w.bride.name[lang]}
        </h1>

        <div className="arch">
          <img src={w.cover.photo} alt="" />
        </div>

        <p className="cover-date">{formatDate(w.eventDate, lang)}</p>
        <p className="invite-text">{t.invite}</p>

        <div className="guest-box">
          <label htmlFor="guest" className="form-label">
            {t.guestLabel}
          </label>
          <input
            id="guest"
            type="text"
            className="form-control form-control-lg text-center"
            value={guest}
            maxLength={60}
            placeholder={t.guestPlaceholder}
            onChange={(e) => setGuest(e.target.value)}
          />
          {guest.trim() && (
            <p className="greet">
              {t.dear} <strong>{guest}</strong>
            </p>
          )}
        </div>

        <button type="button" className="scroll-hint" onClick={goNext}>
          {t.scroll} <i className="bi bi-chevron-double-down" />
        </button>
      </div>
    </section>
  );
}

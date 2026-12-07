import Reveal from './Reveal';
import { formatDate, num } from '../utils';

export default function Schedule({ t, lang, w }) {
  return (
    <section className="section section-blush">
      <div className="container">
        <Reveal>
          <h2 className="section-title">{t.schedule}</h2>
          <div className="divider"><i className="bi bi-heart-fill" /></div>
        </Reveal>

        <div className="row g-4 justify-content-center">
          {w.days.map((day, i) => (
            <div className="col-12 col-md-6 col-lg-5" key={day.date}>
              <Reveal delay={i * 150}>
                <div className="day-card">
                  <h3 className="day-label">{day.label[lang]}</h3>
                  <p className="day-date">{formatDate(`${day.date}T00:00:00+07:00`, lang)}</p>
                  <ul className="tl list-unstyled">
                    {day.events.map((ev) => (
                      <li className="tl-item" key={ev.time + ev.title.en}>
                        <span className="tl-time">{num(ev.time, lang)}</span>
                        <span className="tl-title">{ev.title[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

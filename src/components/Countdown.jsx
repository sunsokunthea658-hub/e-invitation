import { useEffect, useState } from 'react';
import Reveal from './Reveal';
import AddToCalendar from './AddToCalendar';
import { formatDate, num } from '../utils';

const remaining = (target) => {
  const ms = Math.max(0, new Date(target).getTime() - Date.now());
  return {
    done: ms === 0,
    d: Math.floor(ms / 86400000),
    h: Math.floor(ms / 3600000) % 24,
    m: Math.floor(ms / 60000) % 60,
    s: Math.floor(ms / 1000) % 60,
  };
};

export default function Countdown({ t, lang, w }) {
  const [left, setLeft] = useState(() => remaining(w.eventDate));

  useEffect(() => {
    const id = setInterval(() => setLeft(remaining(w.eventDate)), 1000);
    return () => clearInterval(id);
  }, [w.eventDate]);

  const pad = (n) => String(n).padStart(2, '0');
  const boxes = [
    [left.d, t.days],
    [pad(left.h), t.hours],
    [pad(left.m), t.minutes],
    [pad(left.s), t.seconds],
  ];

  return (
    <section className="section">
      <div className="container text-center">
        <Reveal>
          <h2 className="section-title">{t.countdown}</h2>
          <div className="divider"><i className="bi bi-heart-fill" /></div>
          <p className="countdown-date">{formatDate(w.eventDate, lang)}</p>
        </Reveal>

        <Reveal delay={150}>
          {left.done ? (
            <p className="married">{t.married}</p>
          ) : (
            <div className="row g-2 g-md-3 justify-content-center cd">
              {boxes.map(([value, label]) => (
                <div className="col-3 col-md-2" key={label}>
                  <div className="cd-box">
                    <div className="cd-num">{num(value, lang)}</div>
                    <div className="cd-label">{label}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Reveal>

        {!left.done && (
          <Reveal delay={250}>
            <AddToCalendar t={t} lang={lang} w={w} />
          </Reveal>
        )}
      </div>
    </section>
  );
}

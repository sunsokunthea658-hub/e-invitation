import { useCallback, useEffect, useState } from 'react';
import Reveal from './Reveal';

export default function Gallery({ t, w }) {
  const photos = w.gallery;
  const [index, setIndex] = useState(null); // null = lightbox closed

  const close = useCallback(() => setIndex(null), []);
  const prev = useCallback(
    () => setIndex((i) => (i === null ? i : (i - 1 + photos.length) % photos.length)),
    [photos.length]
  );
  const next = useCallback(
    () => setIndex((i) => (i === null ? i : (i + 1) % photos.length)),
    [photos.length]
  );

  useEffect(() => {
    if (index === null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, close, prev, next]);

  return (
    <section className="section">
      <div className="container">
        <Reveal>
          <h2 className="section-title">{t.gallery}</h2>
          <div className="divider"><i className="bi bi-heart-fill" /></div>
        </Reveal>

        <div className="row g-2 g-md-3">
          {photos.map((src, i) => (
            <div className="col-6 col-md-4" key={i}>
              <Reveal delay={(i % 3) * 100}>
                <button type="button" className="gal-item" onClick={() => setIndex(i)}>
                  <img src={src} alt="" loading="lazy" />
                </button>
              </Reveal>
            </div>
          ))}
        </div>
      </div>

      {index !== null && (
        <div className="lightbox" onClick={close} role="dialog" aria-modal="true">
          <button type="button" className="lb-btn lb-close" onClick={close} aria-label={t.close}>
            <i className="bi bi-x-lg" />
          </button>
          <button
            type="button"
            className="lb-btn lb-prev"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Previous"
          >
            <i className="bi bi-chevron-left" />
          </button>
          <img src={photos[index]} alt="" onClick={(e) => e.stopPropagation()} />
          <button
            type="button"
            className="lb-btn lb-next"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Next"
          >
            <i className="bi bi-chevron-right" />
          </button>
        </div>
      )}
    </section>
  );
}

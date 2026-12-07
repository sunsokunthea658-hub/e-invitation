import Reveal from './Reveal';

export default function Location({ t, lang, w }) {
  const { venue } = w;
  const embed = `https://www.google.com/maps?q=${venue.lat},${venue.lng}&z=16&output=embed`;
  const open = `https://www.google.com/maps/search/?api=1&query=${venue.lat},${venue.lng}`;

  return (
    <section className="section section-blush">
      <div className="container text-center">
        <Reveal>
          <h2 className="section-title">{t.location}</h2>
          <div className="divider"><i className="bi bi-heart-fill" /></div>
          <h3 className="venue-name">{venue.name[lang]}</h3>
          <p className="venue-address">{venue.address[lang]}</p>
        </Reveal>

        <Reveal delay={150}>
          <div className="map-wrap mx-auto">
            <div className="ratio ratio-4x3 map-frame">
              <iframe
                title="Map"
                src={embed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
          <a className="btn btn-gold mt-4 px-4" href={open} target="_blank" rel="noreferrer">
            <i className="bi bi-geo-alt-fill me-2" />
            {t.openMap}
          </a>
        </Reveal>
      </div>
    </section>
  );
}

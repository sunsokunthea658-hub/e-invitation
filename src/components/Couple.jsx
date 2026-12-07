import Reveal from './Reveal';

function Person({ role, relation, person, lang }) {
  return (
    <div className="person text-center">
      <div className="person-photo">
        <img src={person.photo} alt={person.full[lang]} />
      </div>
      <p className="role">{role}</p>
      <h3 className="person-name">{person.full[lang]}</h3>
      <p className="parents">
        {relation}
        <br />
        {person.parents[lang]}
      </p>
    </div>
  );
}

export default function Couple({ t, lang, w }) {
  return (
    <section id="couple" className="section section-blush">
      <div className="container">
        <Reveal>
          <h2 className="section-title">{t.coupleTitle}</h2>
          <div className="divider"><i className="bi bi-heart-fill" /></div>
        </Reveal>

        <div className="row g-5 justify-content-center">
          <div className="col-12 col-md-5">
            <Reveal>
              <Person role={t.groomLbl} relation={t.sonOf} person={w.groom} lang={lang} />
            </Reveal>
          </div>
          <div className="col-12 col-md-5">
            <Reveal delay={150}>
              <Person role={t.brideLbl} relation={t.daughterOf} person={w.bride} lang={lang} />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

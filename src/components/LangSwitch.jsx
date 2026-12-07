export default function LangSwitch({ lang, setLang }) {
  return (
    <div className="lang-switch btn-group btn-group-sm" role="group" aria-label="Language">
      <button
        type="button"
        className={`btn ${lang === 'km' ? 'btn-gold' : 'btn-outline-gold'}`}
        onClick={() => setLang('km')}
      >
        ខ្មែរ
      </button>
      <button
        type="button"
        className={`btn ${lang === 'en' ? 'btn-gold' : 'btn-outline-gold'}`}
        onClick={() => setLang('en')}
      >
        EN
      </button>
    </div>
  );
}

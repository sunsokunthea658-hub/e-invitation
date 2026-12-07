import { useEffect, useState } from 'react';
import { wedding } from './data/config';
import { t as dictionary } from './i18n';
import useMusic from './useMusic';
import Envelope from './components/Envelope';
import LangSwitch from './components/LangSwitch';
import MusicButton from './components/MusicButton';
import Cover from './components/Cover';
import Couple from './components/Couple';
import Countdown from './components/Countdown';
import Schedule from './components/Schedule';
import Gallery from './components/Gallery';
import Location from './components/Location';
import Rsvp from './components/Rsvp';
import QrCode from './components/QrCode';
import Share from './components/Share';
import KhmerBackground from './components/KhmerBackground';

const readLang = () => {
  try {
    return localStorage.getItem('lang') || 'km';
  } catch {
    return 'km';
  }
};

export default function App() {
  const [lang, setLang] = useState(readLang);
  const [revealed, setRevealed] = useState(false); // envelope started to fade out
  const [envelopeGone, setEnvelopeGone] = useState(false); // envelope removed
  const [guest, setGuest] = useState(
    () => new URLSearchParams(window.location.search).get('guest') || ''
  );
  const t = dictionary[lang];
  const music = useMusic(wedding.music);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = `${wedding.groom.name[lang]} & ${wedding.bride.name[lang]}`;
    try {
      localStorage.setItem('lang', lang);
    } catch {
      /* storage can be blocked, ignore */
    }
  }, [lang]);

  // Keep the page from scrolling until the envelope has been opened.
  useEffect(() => {
    document.body.style.overflow = revealed ? '' : 'hidden';
  }, [revealed]);

  return (
    <>
      <KhmerBackground />
      <LangSwitch lang={lang} setLang={setLang} />

      {revealed && music.available && (
        <MusicButton t={t} playing={music.playing} onToggle={music.toggle} />
      )}

      {!envelopeGone && (
        <Envelope
          t={t}
          initials={`${wedding.groom.name.en[0]} & ${wedding.bride.name.en[0]}`}
          onOpen={music.start}
          onReveal={() => setRevealed(true)}
          onDone={() => setEnvelopeGone(true)}
        />
      )}

      <main className={`page ${revealed ? 'show' : ''}`}>
        <Cover t={t} lang={lang} w={wedding} guest={guest} setGuest={setGuest} />
        <Couple t={t} lang={lang} w={wedding} />
        <Countdown t={t} lang={lang} w={wedding} />
        <Schedule t={t} lang={lang} w={wedding} />
        <Gallery t={t} w={wedding} />
        <Location t={t} lang={lang} w={wedding} />
        <Rsvp t={t} lang={lang} w={wedding} guest={guest} />
        <QrCode t={t} w={wedding} guest={guest} />
        <Share t={t} lang={lang} w={wedding} guest={guest} />
      </main>
    </>
  );
}

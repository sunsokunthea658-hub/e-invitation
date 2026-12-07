import { useEffect, useRef, useState } from 'react';
import Reveal from './Reveal';
import { inviteLink } from '../utils';

export default function Share({ t, lang, w, guest }) {
  const [toast, setToast] = useState('');
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  // The shared link. If a guest name is typed on the cover, it is added as ?guest=Name
  // so the person who opens the link sees their own name on the cover.
  const link = () => inviteLink(guest, w.siteUrl);

  const show = (message) => {
    setToast(message);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(''), 2600);
  };

  const copy = async (message = t.copied) => {
    try {
      await navigator.clipboard.writeText(link());
      show(message);
    } catch {
      window.prompt(t.copy, link());
    }
  };

  const telegram = () => {
    const url = `https://t.me/share/url?url=${encodeURIComponent(link())}&text=${encodeURIComponent(t.shareText)}`;
    window.open(url, '_blank', 'noopener');
  };

  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

  const messenger = () => {
    const l = encodeURIComponent(link());
    if (isMobile) {
      // Opens the Messenger app's share screen.
      window.location.href = `fb-messenger://share/?link=${l}`;
    } else if (w.facebookAppId) {
      window.open(
        `https://www.facebook.com/dialog/send?app_id=${w.facebookAppId}&link=${l}&redirect_uri=${l}`,
        '_blank',
        'noopener'
      );
    } else {
      // No App ID: copy the link and open Messenger on the web.
      copy(t.messengerHint);
      window.open('https://www.messenger.com/', '_blank', 'noopener');
    }
  };

  const nativeShare = () =>
    navigator
      .share({
        title: `${w.groom.name[lang]} & ${w.bride.name[lang]}`,
        text: t.shareText,
        url: link(),
      })
      .catch(() => {});

  return (
    <footer className="section share">
      <div className="container text-center">
        <Reveal>
          <h2 className="section-title">{t.share}</h2>
          <div className="divider"><i className="bi bi-heart-fill" /></div>

          <div className="d-flex flex-wrap justify-content-center gap-2 gap-md-3">
            <button type="button" className="btn btn-telegram" onClick={telegram}>
              <i className="bi bi-telegram me-2" />
              {t.telegram}
            </button>
            <button type="button" className="btn btn-messenger" onClick={messenger}>
              <i className="bi bi-messenger me-2" />
              {t.messenger}
            </button>
            {typeof navigator.share === 'function' && (
              <button type="button" className="btn btn-outline-gold" onClick={nativeShare}>
                <i className="bi bi-share-fill me-2" />
                {t.more}
              </button>
            )}
            <button type="button" className="btn btn-outline-gold" onClick={() => copy()}>
              <i className="bi bi-link-45deg me-2" />
              {t.copy}
            </button>
          </div>

          <p className="thanks">{t.thanks}</p>
          <p className="thanks-names script">
            {w.groom.name[lang]} &amp; {w.bride.name[lang]}
          </p>
        </Reveal>
      </div>

      {toast && <div className="toast-msg">{toast}</div>}
    </footer>
  );
}

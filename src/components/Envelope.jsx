import { useEffect, useRef, useState } from 'react';
import Petals from './Petals';

// Closed envelope with Khmer (kbach) decoration. Tap it: the flap opens, the letter slides up,
// then the page fades in.
// onOpen runs right away inside the tap (browsers only allow music to start from a tap).
export default function Envelope({ t, initials, onOpen, onReveal, onDone }) {
  const [phase, setPhase] = useState('closed'); // closed | opening | leaving
  const timers = useRef([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const open = () => {
    if (phase !== 'closed') return;
    setPhase('opening');
    if (onOpen) onOpen();
    timers.current.push(
      setTimeout(() => {
        setPhase('leaving');
        onReveal();
      }, 2000),
      setTimeout(onDone, 2800)
    );
  };

  const onKey = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      open();
    }
  };

  return (
    <div
      className={`env-stage ${phase}`}
      role="button"
      tabIndex={0}
      aria-label={t.open}
      onClick={open}
      onKeyDown={onKey}
    >
      <Petals count={12} />
      <span className="env-corner kb-tl" />
      <span className="env-corner kb-tr" />
      <span className="env-corner kb-bl" />
      <span className="env-corner kb-br" />

      <div className="env-float">
        <div className="envelope">
          <div className="env-back" />

          <div className="env-letter">
            <span className="env-letter-line">{t.title}</span>
            <span className="env-letter-names script">{initials}</span>
          </div>

          <div className="env-pocket">
            <svg viewBox="0 0 300 200" aria-hidden="true">
              {/* gold edge under the flap and the folds of the front pocket */}
              <path d="M0 0 L150 112 L300 0" fill="none" stroke="#e2c27a" strokeWidth="5" />
              <path
                d="M0 200 L150 112 L300 200"
                fill="none"
                stroke="#e2c27a"
                strokeWidth="1.6"
                strokeOpacity="0.75"
              />
              <path
                d="M8 190 L150 122 L292 190"
                fill="none"
                stroke="#e2c27a"
                strokeWidth="2"
                strokeDasharray="0.1 6"
                strokeLinecap="round"
                strokeOpacity="0.9"
              />
            </svg>
          </div>

          <div className="env-flap">
            <svg viewBox="0 0 300 112" aria-hidden="true">
              <path d="M0 0 L150 112 L300 0" fill="none" stroke="#e2c27a" strokeWidth="6" />
              <path
                d="M12 4 L150 100 L288 4"
                fill="none"
                stroke="#e2c27a"
                strokeWidth="2.4"
                strokeDasharray="0.1 6.5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="env-seal">
            <i />
          </div>
        </div>
      </div>

      <p className="env-hint">{t.open}</p>
    </div>
  );
}

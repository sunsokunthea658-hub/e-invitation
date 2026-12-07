import { useCallback, useEffect, useRef, useState } from 'react';

// Background music. Browsers only allow sound after a tap, so start() is called
// from the envelope tap. If the file is missing, `available` becomes false and
// the on/off button is not shown.
export default function useMusic(src) {
  const audio = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [available, setAvailable] = useState(Boolean(src));

  useEffect(() => {
    if (!src) {
      setAvailable(false);
      return undefined;
    }
    setAvailable(true);

    let disposed = false;
    const a = new Audio(src);
    a.loop = true;
    a.volume = 0.6;
    a.preload = 'metadata';

    a.addEventListener('play', () => !disposed && setPlaying(true));
    a.addEventListener('pause', () => !disposed && setPlaying(false));
    a.addEventListener('error', () => {
      if (disposed) return;
      setAvailable(false);
      setPlaying(false);
    });

    audio.current = a;
    return () => {
      disposed = true;
      a.pause();
      a.removeAttribute('src');
      a.load();
      audio.current = null;
    };
  }, [src]);

  const start = useCallback(() => {
    audio.current?.play().catch(() => {});
  }, []);

  const toggle = useCallback(() => {
    const a = audio.current;
    if (!a) return;
    if (a.paused) a.play().catch(() => {});
    else a.pause();
  }, []);

  return { playing, available, start, toggle };
}

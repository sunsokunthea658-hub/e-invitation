import { memo, useMemo } from 'react';

const rand = (a, b) => a + Math.random() * (b - a);

// Golden lotus petals that drift down the screen. Used behind the page and on the envelope screen.
// Change `count` to get more or fewer petals.
function Petals({ count = 14 }) {
  const items = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        left: rand(0, 100),
        size: rand(16, 34),
        fall: rand(14, 26), // seconds to fall once
        delay: -rand(0, 26), // negative delay: the petal is already on its way when the page opens
        sway: rand(3, 6),
        amp: rand(14, 46),
        rot: rand(25, 80),
        op: rand(0.55, 0.95),
      })),
    [count]
  );

  return (
    <div className="petals" aria-hidden="true">
      {items.map((p, i) => (
        <span
          key={i}
          className="petal"
          style={{ '--l': `${p.left}%`, '--d': `${p.fall}s`, '--dl': `${p.delay}s` }}
        >
          <i
            style={{
              '--w': `${p.size}px`,
              '--sw': `${p.sway}s`,
              '--x': `${p.amp}px`,
              '--r': `${p.rot}deg`,
              '--o': p.op,
            }}
          />
        </span>
      ))}
    </div>
  );
}

export default memo(Petals);

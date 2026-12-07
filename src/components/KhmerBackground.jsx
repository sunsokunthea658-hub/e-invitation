import { memo } from 'react';
import Petals from './Petals';

// Animated Khmer-pattern background that stays behind the whole page:
//  - a lattice of lotus rosettes that slowly drifts
//  - a soft golden glow that breathes
//  - a light that sweeps across now and then
//  - lotus petals drifting down
// The artwork is in src/assets/kbach/ and the styling in src/styles.css (".khmer-bg").
function KhmerBackground() {
  return (
    <div className="khmer-bg" aria-hidden="true">
      <span className="kb-glow" />
      <span className="kb-shine" />
      <Petals count={14} />
    </div>
  );
}

export default memo(KhmerBackground);

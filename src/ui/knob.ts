// A rotary knob: drag around it (or up/down), scroll, or use arrow keys.
// One full turn changes the value by `perTurn`.

export interface KnobOptions {
  label: string;
  perTurn: number;
  get: () => number;
  set: (v: number) => void;
  step?: number;
}

export function createKnob(opts: KnobOptions): HTMLElement {
  const wrap = document.createElement('div');
  wrap.className = 'knob-wrap';
  const knob = document.createElement('div');
  knob.className = 'knob';
  knob.tabIndex = 0;
  knob.setAttribute('role', 'slider');
  knob.setAttribute('aria-label', opts.label);
  knob.innerHTML = '<div class="knob-cap"><div class="knob-mark"></div></div>';
  const caption = document.createElement('div');
  caption.className = 'knob-label';
  caption.textContent = opts.label;
  wrap.append(knob, caption);

  const step = opts.step ?? 1;
  let angle = 0;
  let acc = 0;
  const cap = knob.firstElementChild as HTMLElement;
  const render = () => {
    cap.style.transform = `rotate(${angle}deg)`;
    knob.setAttribute('aria-valuenow', String(opts.get()));
  };
  const turn = (deg: number) => {
    angle += deg;
    acc += (deg / 360) * opts.perTurn;
    const whole = Math.trunc(acc / step) * step;
    if (whole !== 0) {
      acc -= whole;
      opts.set(opts.get() + whole);
    }
    render();
  };

  let last: number | null = null;
  let lastY = 0;
  const centre = () => {
    const r = knob.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  };
  knob.addEventListener('pointerdown', (e) => {
    knob.setPointerCapture(e.pointerId);
    const c = centre();
    last = (Math.atan2(e.clientY - c.y, e.clientX - c.x) * 180) / Math.PI;
    lastY = e.clientY;
    e.preventDefault();
  });
  knob.addEventListener('pointermove', (e) => {
    if (last === null) return;
    const c = centre();
    const dist = Math.hypot(e.clientX - c.x, e.clientY - c.y);
    if (dist < 12) {
      // too close to the centre for a stable angle: treat as vertical drag
      turn((lastY - e.clientY) * 2);
    } else {
      const a = (Math.atan2(e.clientY - c.y, e.clientX - c.x) * 180) / Math.PI;
      let d = a - last;
      if (d > 180) d -= 360;
      if (d < -180) d += 360;
      turn(d);
      last = a;
    }
    lastY = e.clientY;
  });
  const end = () => (last = null);
  knob.addEventListener('pointerup', end);
  knob.addEventListener('pointercancel', end);
  knob.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      turn(e.deltaY < 0 ? (360 * step) / opts.perTurn : (-360 * step) / opts.perTurn);
    },
    { passive: false },
  );
  knob.addEventListener('keydown', (e) => {
    const big = e.shiftKey ? 10 : 1;
    if (e.key === 'ArrowUp' || e.key === 'ArrowRight') turn(((360 * step) / opts.perTurn) * big);
    else if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') turn(((-360 * step) / opts.perTurn) * big);
    else return;
    e.preventDefault();
  });
  render();
  return wrap;
}

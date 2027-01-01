const sleep = (ms, signal) =>
  new Promise((resolve, reject) => {
    const timer = setTimeout(resolve, ms);
    signal.addEventListener(
      "abort",
      () => {
        clearTimeout(timer);
        reject(signal.reason);
      },
      { once: true }
    );
  });

const easeInOut = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

const glide = (from, to, duration, onFrame, signal) =>
  new Promise((resolve, reject) => {
    const start = performance.now();
    const tick = (now) => {
      if (signal.aborted) return reject(signal.reason);
      const t = Math.min((now - start) / duration, 1);
      const e = easeInOut(t);
      onFrame(from.x + (to.x - from.x) * e, from.y + (to.y - from.y) * e);
      if (t < 1) requestAnimationFrame(tick);
      else resolve();
    };
    requestAnimationFrame(tick);
  });

const createPointer = ({ cell, cursor, target }) => {
  let position = { x: 0, y: 0 };
  let over = null;

  const client = () => {
    const rect = cell.getBoundingClientRect();
    const scale = rect.width / cell.offsetWidth;
    return {
      clientX: rect.left + position.x * scale,
      clientY: rect.top + position.y * scale,
    };
  };

  const fire = (type, element, extra = {}) => {
    if (!element) return;
    const Event = type.startsWith("pointer") ? PointerEvent : MouseEvent;
    element.dispatchEvent(
      new Event(type, {
        bubbles: true,
        cancelable: true,
        composed: true,
        pointerId: 99,
        pointerType: "mouse",
        isPrimary: true,
        button: 0,
        ...client(),
        ...extra,
      })
    );
  };

  const moveTo = (x, y) => {
    position = { x, y };
    cursor.style.translate = `${x}px ${y}px`;

    const { clientX, clientY } = client();
    const hit = document.elementFromPoint(clientX, clientY);
    const next = cell.contains(hit) ? hit : null;

    if (next !== over) {
      fire("pointerout", over, { relatedTarget: next });
      fire("mouseout", over, { relatedTarget: next });
      fire("pointerover", next, { relatedTarget: over });
      fire("mouseover", next, { relatedTarget: over });
      over = next;
    }
    fire("pointermove", over);
    fire("mousemove", over);
    target.toggleAttribute("data-hover", !!over && target.contains(over));
  };

  const down = () => {
    cursor.classList.add("down");
    target.setAttribute("data-press", "");
    fire("pointerdown", over);
    fire("mousedown", over);
  };

  const up = () => {
    cursor.classList.remove("down");
    target.removeAttribute("data-press");
    fire("pointerup", over, { button: 0 });
    fire("mouseup", over);
    fire("click", over);
  };

  const reset = () => {
    target.removeAttribute("data-hover");
    target.removeAttribute("data-press");
    cursor.classList.remove("down", "visible");
  };

  return { moveTo, down, up, reset, get position() { return position; } };
};

const centreOf = (element, cell) => {
  const rect = element.getBoundingClientRect();
  const cellRect = cell.getBoundingClientRect();
  const scale = cellRect.width / cell.offsetWidth;
  return {
    x: (rect.left - cellRect.left + rect.width / 2) / scale,
    y: (rect.top - cellRect.top + rect.height / 2) / scale,
    width: rect.width / scale,
    height: rect.height / scale,
  };
};

const wanderPath = [
  [-0.38, -0.2],
  [0.36, 0.22],
  [0.3, -0.24],
  [-0.3, 0.24],
  [0.05, 0.05],
];

const offCell = (from, cell) => {
  const width = cell.offsetWidth;
  const height = cell.offsetHeight;

  const exits = [
    { x: -40, y: from.y + 40, distance: from.x + 40 },
    { x: width + 6, y: from.y + 40, distance: width - from.x },
    { x: from.x + 40, y: -40, distance: from.y + 40 },
    { x: from.x + 40, y: height + 6, distance: height - from.y },
  ];
  return exits.reduce((a, b) => (b.distance < a.distance ? b : a));
};

const travelTime = (distance) => Math.min(Math.max(distance * 3, 600), 900);

export const runDemo = async ({ cell, stage, cursor, delay, cycle, hold, wander, signal }) => {
  const target =
    stage.querySelector("[data-demo-target]") ?? stage.querySelector("button");
  if (!target) return;

  const pointer = createPointer({ cell, cursor, target });
  const move = (to, ms) => glide(pointer.position, to, ms, pointer.moveTo, signal);

  try {
    await sleep(delay, signal);

    while (true) {
      const started = performance.now();
      const centre = centreOf(target, cell);
      const aim = { x: centre.x + 10, y: centre.y + 6 };
      const outside = offCell(aim, cell);

      pointer.moveTo(outside.x, outside.y);
      cursor.classList.add("visible");
      await move(aim, travelTime(outside.distance));

      if (wander) {
        for (const [dx, dy] of wanderPath) {
          await move(
            { x: centre.x + dx * centre.width, y: centre.y + dy * centre.height },
            520
          );
        }
      }
      await sleep(450, signal);

      pointer.down();
      await sleep(hold, signal);
      pointer.up();
      await sleep(1100, signal);

      await move(outside, travelTime(outside.distance));
      cursor.classList.remove("visible");

      const elapsed = performance.now() - started;
      await sleep(Math.max(cycle - elapsed, 400), signal);
    }
  } catch {
  } finally {
    pointer.reset();
  }
};

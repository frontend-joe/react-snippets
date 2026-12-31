import { useState } from "react";
import "./Magnetic.css";

const PULL = 0.4;

export const Magnetic = () => {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const onPointerMove = (e) => {
    const area = e.currentTarget;
    const rect = area.getBoundingClientRect();
    const scale = rect.width / area.offsetWidth;
    setOffset({
      x: ((e.clientX - rect.left - rect.width / 2) / scale) * PULL,
      y: ((e.clientY - rect.top - rect.height / 2) / scale) * PULL,
    });
  };

  return (
    <div
      className="magnetic"
      onPointerMove={onPointerMove}
      onPointerLeave={() => setOffset({ x: 0, y: 0 })}
    >
      <button
        type="button"
        className="magnetic-btn"
        style={{ translate: `${offset.x}px ${offset.y}px` }}
      >
        <span style={{ translate: `${offset.x * 0.4}px ${offset.y * 0.4}px` }}>
          Pull
        </span>
      </button>
    </div>
  );
};

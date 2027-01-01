import { useEffect, useRef } from "react";
import { runDemo } from "./demo";
import "./Cell.css";

const pad = (n) => String(n).padStart(2, "0");

export const Cell = ({ item, index, autoplay, cycle, stagger }) => {
  const { component: Snippet, label } = item;
  const cellRef = useRef(null);
  const stageRef = useRef(null);
  const cursorRef = useRef(null);

  useEffect(() => {
    if (!autoplay || item.demo === false) return;
    const controller = new AbortController();

    runDemo({
      cell: cellRef.current,
      stage: stageRef.current,
      cursor: cursorRef.current,
      delay: index * stagger,
      cycle,
      hold: item.hold ?? 160,
      wander: item.wander ?? false,
      signal: controller.signal,
    });

    return () => controller.abort();
  }, [autoplay, index, stagger, cycle, item]);

  return (
    <div className="cell" ref={cellRef}>
      <span className="cell-number">{pad(index + 1)}</span>
      <div className="cell-stage" ref={stageRef}>
        <div className="cell-snippet">
          <Snippet />
        </div>
      </div>
      <span className="cell-label">{label}</span>
      <svg className="cell-cursor" ref={cursorRef} viewBox="0 0 24 24">
        <path d="M5 3l14 8.2-6.1 1.3 3.6 7-2.7 1.4-3.6-7L5 18.4z" />
      </svg>
    </div>
  );
};

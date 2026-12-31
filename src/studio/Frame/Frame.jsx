import { useLayoutEffect, useRef, useState } from "react";
import "./Frame.css";

export const Frame = ({ width, height, children }) => {
  const viewportRef = useRef(null);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      const space = entry.contentRect;
      setScale(Math.min(space.width / width, space.height / height));
    });
    observer.observe(viewportRef.current);
    return () => observer.disconnect();
  }, [width, height]);

  return (
    <div className="frame-viewport" ref={viewportRef}>
      <div
        className="frame"
        style={{ width: width * scale, height: height * scale }}
      >
        <div className="frame-canvas" style={{ width, height, scale }}>
          {children}
        </div>
      </div>
    </div>
  );
};

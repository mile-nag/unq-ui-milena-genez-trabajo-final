import { useRef, useState } from "react";

const useDraggable = (resetKey) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [lastResetKey, setLastResetKey] = useState(resetKey);
  const dragStart = useRef(null);

  if (resetKey !== lastResetKey) {
    setLastResetKey(resetKey);
    setPosition({ x: 0, y: 0 });
  }

  const handlePointerDown = (e) => {
    if (e.button !== 0 || e.pointerType === "touch" || e.target.closest("button")) {
      return;
    }
    dragStart.current = {
      pointerX: e.clientX,
      pointerY: e.clientY,
      x: position.x,
      y: position.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!dragStart.current) {
      return;
    }
    const start = dragStart.current;
    setPosition({
      x: start.x + e.clientX - start.pointerX,
      y: start.y + e.clientY - start.pointerY,
    });
  };

  const handlePointerUp = () => {
    dragStart.current = null;
  };

  return {
    style: { transform: `translate(${position.x}px, ${position.y}px)` },
    handleProps: {
      onPointerDown: handlePointerDown,
      onPointerMove: handlePointerMove,
      onPointerUp: handlePointerUp,
      onPointerCancel: handlePointerUp,
    },
  };
};

export default useDraggable;
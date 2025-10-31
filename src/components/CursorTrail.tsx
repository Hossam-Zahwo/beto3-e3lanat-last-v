import React, { useEffect, useState } from 'react';

const CursorTrail = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const moveHandler = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', moveHandler);
    return () => window.removeEventListener('mousemove', moveHandler);
  }, []);

  return (
    <div
      className="pointer-events-none fixed z-[-10] w-72 h-72 rounded-full bg-gradient-to-r from-yellow-300 to-yellow-500 opacity-20 blur-3xl transition-all duration-300"
      style={{
        transform: `translate(${position.x - 144}px, ${position.y - 144}px)`,
      }}
    />
  );
};

export default CursorTrail;

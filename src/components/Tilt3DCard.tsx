import { useState, type MouseEvent, type ReactNode } from 'react';

interface Tilt3DCardProps {
  children: ReactNode;
  enabled?: boolean;
  maxTilt?: number;
  className?: string;
  testId?: string;
}

export function Tilt3DCard({
  children,
  enabled = true,
  maxTilt = 7,
  className = '',
  testId,
}: Tilt3DCardProps) {
  const [tilt, setTilt] = useState({
    rx: 0,
    ry: 0,
    gx: 50,
    gy: 50,
    active: false,
  });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!enabled) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: Number(((0.5 - py) * maxTilt * 2).toFixed(2)),
      ry: Number(((px - 0.5) * maxTilt * 2).toFixed(2)),
      gx: Math.round(px * 100),
      gy: Math.round(py * 100),
      active: true,
    });
  };

  const handleLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  };

  return (
    <div
      data-testid={testId}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={
        enabled
          ? {
              transform: `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${tilt.active ? 1.014 : 1})`,
              transition: tilt.active
                ? 'transform 110ms ease-out, box-shadow 200ms ease-out'
                : 'transform 460ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 420ms ease',
              boxShadow: tilt.active
                ? '0 28px 60px -16px rgba(0, 0, 0, 0.72), 0 0 28px -8px rgba(212, 175, 99, 0.22)'
                : '0 10px 28px -12px rgba(0, 0, 0, 0.4)',
            }
          : undefined
      }
      className={`relative rounded-[24px] will-change-transform ${className}`}
    >
      {children}
      {enabled && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[24px] transition-opacity duration-300"
          style={{
            opacity: tilt.active ? 1 : 0,
            background: `radial-gradient(circle 280px at ${tilt.gx}% ${tilt.gy}%, rgba(246, 223, 169, 0.14), rgba(124, 238, 245, 0.05) 45%, transparent 72%)`,
          }}
        />
      )}
    </div>
  );
}

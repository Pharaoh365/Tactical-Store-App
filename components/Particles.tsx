import React, { useEffect, useState } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
  size: number;
}

export const EquipParticles: React.FC<{ trigger: number; x?: number; y?: number }> = ({ trigger, x, y }) => {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    if (trigger === 0) return;

    const startX = x || window.innerWidth / 2;
    const startY = y || window.innerHeight / 2;
    const count = 15;
    
    const newParticles: Particle[] = Array.from({ length: count }).map((_, i) => ({
      id: Date.now() + i,
      x: startX,
      y: startY,
      vx: (Math.random() - 0.5) * 15, // Fast explosive speed
      vy: (Math.random() - 0.5) * 15,
      life: 1.0,
      color: Math.random() > 0.6 ? '#06b6d4' : (Math.random() > 0.5 ? '#f59e0b' : '#ffffff'), // Cyan, Amber, White
      size: Math.random() * 3 + 1
    }));
    
    setParticles(prev => [...prev, ...newParticles]);
  }, [trigger, x, y]);

  useEffect(() => {
    if (particles.length === 0) return;

    const interval = setInterval(() => {
      setParticles(prev => prev.map(p => ({
        ...p,
        x: p.x + p.vx * 0.9, // Friction
        y: p.y + p.vy * 0.9,
        life: p.life - 0.04
      })).filter(p => p.life > 0));
    }, 16);

    return () => clearInterval(interval);
  }, [particles]);

  if (particles.length === 0) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[100] overflow-hidden">
      {particles.map(p => (
        <div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            opacity: p.life,
            boxShadow: `0 0 ${p.size * 2}px ${p.color}`
          }}
        />
      ))}
    </div>
  );
};

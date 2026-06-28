import { useEffect, useRef, useState } from 'react';

interface DoodleParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  type: 'star' | 'cart' | 'box' | 'percent' | 'smile' | 'sparkle' | 'growth';
  color: string;
  rotation: number;
  rotationSpeed: number;
  scale: number;
  targetScale: number;
  opacity: number;
  text?: string;
}

export default function DoodleCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<DoodleParticle[]>([]);
  const mouseRef = useRef({ x: -1000, y: -1000, active: false });
  const [spawnCount, setSpawnCount] = useState(0);

  // Platform specific colors to tie the doodles to the brands
  const doodleColors = [
    '#ff9900', // Amazon Orange
    '#2874f0', // Flipkart Blue
    '#ff3f6c', // Myntra Pink
    '#f7cb15', // Blinkit Yellow
    '#8b5cf6', // SellersXpert Purple
    '#10b981', // Profit Green
  ];

  const types: DoodleParticle['type'][] = ['star', 'cart', 'box', 'percent', 'smile', 'sparkle', 'growth'];

  const createParticle = (x: number, y: number, type?: DoodleParticle['type'], color?: string): DoodleParticle => {
    const finalType = type || types[Math.floor(Math.random() * types.length)];
    const finalColor = color || doodleColors[Math.floor(Math.random() * doodleColors.length)];
    return {
      x,
      y,
      vx: (Math.random() - 0.5) * 4,
      vy: (Math.random() - 0.5) * 4 - 2, // Slight upward drift
      size: Math.random() * 20 + 20, // size between 20 and 40
      type: finalType,
      color: finalColor,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.05,
      scale: 0.1,
      targetScale: 1,
      opacity: 1,
    };
  };

  const spawnExplosion = (x: number, y: number) => {
    const burstCount = 6;
    for (let i = 0; i < burstCount; i++) {
      particlesRef.current.push(createParticle(x, y));
    }
    setSpawnCount(prev => prev + burstCount);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Handle canvas sizing via ResizeObserver
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        canvas.width = width;
        canvas.height = height;

        // Initialize background particles if empty
        if (particlesRef.current.length === 0) {
          const count = Math.min(25, Math.floor((width * height) / 35000));
          for (let i = 0; i < count; i++) {
            particlesRef.current.push(
              createParticle(
                Math.random() * width,
                Math.random() * height
              )
            );
          }
        }
      }
    });

    resizeObserver.observe(container);

    // Main animation loop
    let animationId: number;

    const drawDoodle = (ctx: CanvasRenderingContext2D, p: DoodleParticle) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.scale(p.scale, p.scale);

      ctx.strokeStyle = '#000000';
      ctx.lineWidth = 2.5;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // 3D Shadow Offset setup
      const shadowOffset = 4;
      ctx.shadowColor = 'rgba(0, 0, 0, 0.15)';
      ctx.shadowBlur = 0;
      ctx.shadowOffsetX = shadowOffset;
      ctx.shadowOffsetY = shadowOffset;

      ctx.fillStyle = p.color;

      switch (p.type) {
        case 'star': {
          // Drawing a 5 point hand-drawn star
          ctx.beginPath();
          for (let i = 0; i < 10; i++) {
            const angle = (Math.PI * 2 * i) / 10 - Math.PI / 2;
            const r = i % 2 === 0 ? p.size / 2 : p.size / 4;
            const x = Math.cos(angle) * r;
            const y = Math.sin(angle) * r;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          break;
        }
        case 'smile': {
          // Smiley Circle
          ctx.beginPath();
          ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          // Reset shadows for inner details
          ctx.shadowColor = 'transparent';
          
          // Eyes
          ctx.fillStyle = '#000000';
          ctx.beginPath();
          ctx.arc(-p.size / 6, -p.size / 8, 3, 0, Math.PI * 2);
          ctx.arc(p.size / 6, -p.size / 8, 3, 0, Math.PI * 2);
          ctx.fill();

          // Smile line
          ctx.beginPath();
          ctx.arc(0, p.size / 12, p.size / 5, 0, Math.PI);
          ctx.stroke();
          break;
        }
        case 'cart': {
          // Cute hand-drawn delivery shopping cart
          ctx.beginPath();
          // Basket top
          ctx.moveTo(-p.size / 2, -p.size / 4);
          ctx.lineTo(p.size / 4, -p.size / 4);
          ctx.lineTo(p.size / 8, p.size / 8);
          ctx.lineTo(-p.size / 3, p.size / 8);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          ctx.shadowColor = 'transparent';
          // Handle
          ctx.beginPath();
          ctx.moveTo(-p.size / 2, -p.size / 4);
          ctx.lineTo(-p.size / 1.6, -p.size / 3);
          ctx.lineTo(-p.size / 1.5, -p.size / 6);
          ctx.stroke();

          // Wheels
          ctx.fillStyle = '#000000';
          ctx.beginPath();
          ctx.arc(-p.size / 5, p.size / 4, 4, 0, Math.PI * 2);
          ctx.arc(p.size / 10, p.size / 4, 4, 0, Math.PI * 2);
          ctx.fill();
          break;
        }
        case 'percent': {
          // Draw standard custom e-commerce % sign
          ctx.font = `bold ${p.size}px "Architects Daughter", cursive`;
          ctx.fillStyle = p.color;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          
          // Fill background for text to make it popped
          ctx.fillStyle = '#ffffff';
          ctx.fillText('%', -1, -1);
          ctx.fillStyle = p.color;
          ctx.fillText('%', 0, 0);
          ctx.strokeText('%', 0, 0);
          break;
        }
        case 'box': {
          // 3D Isometric-ish Doodle Delivery Box
          const s = p.size / 2;
          ctx.beginPath();
          // Top lid left
          ctx.moveTo(0, 0);
          ctx.lineTo(-s, -s / 2);
          ctx.lineTo(0, -s);
          ctx.lineTo(s, -s / 2);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          // Left side
          ctx.beginPath();
          ctx.moveTo(-s, -s / 2);
          ctx.lineTo(-s, s / 2);
          ctx.lineTo(0, s);
          ctx.lineTo(0, 0);
          ctx.closePath();
          ctx.fillStyle = adjustBrightness(p.color, -20);
          ctx.fill();
          ctx.stroke();

          // Right side
          ctx.beginPath();
          ctx.moveTo(s, -s / 2);
          ctx.lineTo(s, s / 2);
          ctx.lineTo(0, s);
          ctx.lineTo(0, 0);
          ctx.closePath();
          ctx.fillStyle = adjustBrightness(p.color, -40);
          ctx.fill();
          ctx.stroke();
          break;
        }
        case 'sparkle': {
          // Hand drawn 4-point sparkle star
          ctx.beginPath();
          ctx.moveTo(0, -p.size / 2);
          ctx.quadraticCurveTo(0, 0, p.size / 2, 0);
          ctx.quadraticCurveTo(0, 0, 0, p.size / 2);
          ctx.quadraticCurveTo(0, 0, -p.size / 2, 0);
          ctx.quadraticCurveTo(0, 0, 0, -p.size / 2);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          break;
        }
        case 'growth': {
          // Bouncy upward sales arrow
          ctx.beginPath();
          ctx.moveTo(-p.size / 3, p.size / 3);
          ctx.lineTo(0, -p.size / 6);
          ctx.lineTo(p.size / 3, -p.size / 10);
          ctx.stroke();

          // Arrowhead
          ctx.beginPath();
          ctx.moveTo(p.size / 3, -p.size / 10);
          ctx.lineTo(p.size / 4, -p.size / 2.5);
          ctx.lineTo(p.size / 10, -p.size / 25);
          ctx.closePath();
          ctx.fillStyle = '#000000';
          ctx.fill();
          break;
        }
      }

      ctx.restore();
    };

    // Helper utility to make shaded 3D colors
    const adjustBrightness = (hex: string, percent: number) => {
      let R = parseInt(hex.substring(1, 3), 16);
      let G = parseInt(hex.substring(3, 5), 16);
      let B = parseInt(hex.substring(5, 7), 16);

      R = Math.min(255, Math.max(0, R + percent));
      G = Math.min(255, Math.max(0, G + percent));
      B = Math.min(255, Math.max(0, B + percent));

      const rHex = R.toString(16).padStart(2, '0');
      const gHex = G.toString(16).padStart(2, '0');
      const bHex = B.toString(16).padStart(2, '0');

      return `#${rHex}${gHex}${bHex}`;
    };

    const updateAndDraw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const particles = particlesRef.current;
      const mouse = mouseRef.current;

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];

        // Soft gravity or drift
        p.vy += 0.03; // Tiny gravity
        p.x += p.vx;
        p.y += p.vy;

        // Dampen velocities
        p.vx *= 0.98;
        p.vy *= 0.98;

        // Apply rotation
        p.rotation += p.rotationSpeed;

        // Bounce off canvas side walls
        if (p.x < p.size / 2) {
          p.x = p.size / 2;
          p.vx = Math.abs(p.vx) * 0.8;
        } else if (p.x > canvas.width - p.size / 2) {
          p.x = canvas.width - p.size / 2;
          p.vx = -Math.abs(p.vx) * 0.8;
        }

        // Bounce off floor
        if (p.y > canvas.height - p.size / 2) {
          p.y = canvas.height - p.size / 2;
          p.vy = -Math.abs(p.vy) * 0.7;
          p.vx *= 0.9; // Friction
        }

        // Reset if they float away too high
        if (p.y < -p.size) {
          p.y = canvas.height + p.size;
          p.vy = -Math.random() * 3 - 1;
          p.vx = (Math.random() - 0.5) * 2;
        }

        // Mouse attraction/repulsion
        if (mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) {
            const force = (150 - dist) / 150;
            // Push away
            p.vx += (dx / dist) * force * 0.8;
            p.vy += (dy / dist) * force * 0.8;
          }
        }

        // Animate scales
        if (p.scale < p.targetScale) {
          p.scale += 0.08;
          if (p.scale > p.targetScale) p.scale = p.targetScale;
        }

        // Draw particle
        drawDoodle(ctx, p);
      }

      animationId = requestAnimationFrame(updateAndDraw);
    };

    updateAndDraw();

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.x = e.clientX - rect.left;
      mouseRef.current.y = e.clientY - rect.top;
      mouseRef.current.active = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    const handleClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const clickY = e.clientY - rect.top;
      spawnExplosion(clickX, clickY);
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);
    canvas.addEventListener('click', handleClick);

    return () => {
      resizeObserver.disconnect();
      cancelAnimationFrame(animationId);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      canvas.removeEventListener('click', handleClick);
    };
  }, []);

  return (
    <div id="doodle-interactive-arena" ref={containerRef} className="absolute inset-0 w-full h-full pointer-events-auto z-0 overflow-hidden">
      <canvas ref={canvasRef} className="w-full h-full block cursor-pointer" title="Click to spawn bouncy e-commerce doodles!" />
      <div className="absolute bottom-4 left-4 z-10 select-none bg-white/95 px-3 py-1.5 rounded-lg border-2 border-black text-xs font-mono shadow-neo-sm pointer-events-none flex items-center gap-2">
        <span className="inline-block w-2.5 h-2.5 bg-green-400 rounded-full animate-ping" />
        <span>Tap canvas to burst doodles • Spawns: <strong>{spawnCount}</strong></span>
      </div>
    </div>
  );
}

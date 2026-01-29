import React, { useEffect, useRef } from 'react';

const NeuralCircuitBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: -1000, y: -1000 });
  
  // Ref to store points and their fixed neighbors
  const points = useRef<any[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    // --- CONFIGURATION ---
    const GRID_SPACING = 100; // Distance between points in the "set" grid
    const MOUSE_RADIUS = 180; // How far the mouse pushes
    const PUSH_STRENGTH = 0.5; // How aggressive the push is
    const RELAX_SPEED = 0.1;   // How fast points snap back (0.1 = 10% per frame)

    const COLORS = {
      dark: { node: '#6366f1', line: 'rgba(99, 102, 241, 0.12)' },
      light: { node: '#0a7f5a', line: 'rgba(10, 127, 90, 0.08)' }
    };

    const init = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      
      const newPoints = [];
      const cols = Math.ceil(canvas.width / GRID_SPACING) + 1;
      const rows = Math.ceil(canvas.height / GRID_SPACING) + 1;

      // Create a jittered grid (looks "neural" but stays set)
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const originX = x * GRID_SPACING + (Math.random() - 0.5) * 50;
          const originY = y * GRID_SPACING + (Math.random() - 0.5) * 50;
          newPoints.push({
            originX,
            originY,
            x: originX,
            y: originY,
            vx: 0,
            vy: 0,
            neighbors: [] as number[]
          });
        }
      }

      // Pre-calculate "Always Set" connections (connect each point to right and bottom neighbors)
      for (let i = 0; i < newPoints.length; i++) {
        const current = newPoints[i];
        // Find points within a certain distance to "set" the lines
        for (let j = i + 1; j < newPoints.length; j++) {
          const target = newPoints[j];
          const dx = current.originX - target.originX;
          const dy = current.originY - target.originY;
          const dist = Math.sqrt(dx * dx + dy * dy);

          // Only connect if they are "grid neighbors"
          if (dist > 0 && dist < GRID_SPACING * 1.5) {
            current.neighbors.push(j);
          }
        }
      }
      points.current = newPoints;
    };

    const animate = () => {
      const isDark = document.documentElement.classList.contains('dark');
      const colorSet = isDark ? COLORS.dark : COLORS.light;
      
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // 1. Update Physics
      points.current.forEach(p => {
        const dx = mouse.current.x - p.x;
        const dy = mouse.current.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < MOUSE_RADIUS) {
          // Calculate push force
          const angle = Math.atan2(dy, dx);
          const force = (MOUSE_RADIUS - dist) / MOUSE_RADIUS;
          
          // Target position when pushed
          const targetX = p.x - Math.cos(angle) * force * 20;
          const targetY = p.y - Math.sin(angle) * force * 20;
          
          p.x += (targetX - p.x) * PUSH_STRENGTH;
          p.y += (targetY - p.y) * PUSH_STRENGTH;
        }

        // Elastic return to origin
        p.x += (p.originX - p.x) * RELAX_SPEED;
        p.y += (p.originY - p.y) * RELAX_SPEED;
      });

      // 2. Draw "Always Set" Lines (Draw lines first)
      ctx.beginPath();
      ctx.lineWidth = 0.8; // Ultra thin as requested
      ctx.strokeStyle = colorSet.line;

      points.current.forEach(p => {
        p.neighbors.forEach((neighborIdx: number) => {
          const n = points.current[neighborIdx];
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(n.x, n.y);
        });
      });
      ctx.stroke();

      // 3. Draw Nodes (Very subtle)
      ctx.fillStyle = colorSet.node;
      ctx.globalAlpha = 0.2;
      points.current.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1.0;

      animationFrameId = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    };

    window.addEventListener('resize', init);
    window.addEventListener('mousemove', handleMouseMove);
    
    init();
    animate();

    return () => {
      window.removeEventListener('resize', init);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      {/* Visual fade-out at the very bottom so it doesn't clash with Footer */}
      <div className="absolute inset-0 bg-transparent [mask-image:linear-gradient(to_bottom,white_85%,transparent_100%)]">
        <canvas ref={canvasRef} className="w-full h-full" />
      </div>
    </div>
  );
};

export default NeuralCircuitBackground;
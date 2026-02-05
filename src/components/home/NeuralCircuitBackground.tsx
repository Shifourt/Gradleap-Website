import React, { useEffect, useRef } from 'react';

const KnowledgeConstellation = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: -1000, y: -1000 });
  const particles = useRef<any[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    // --- CONFIGURATION ---
    const PARTICLE_COUNT = 80;
    const CONNECTION_DIST = 150; // Max distance to draw a line
    const MOUSE_DIST = 200;      // Mouse influence radius

    const COLORS = {
      dark: { dot: '#818cf8', line: '99, 102, 241' },
      light: { dot: '#059669', line: '5, 150, 105' }
    };

    const init = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      
      const newParticles = [];
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        newParticles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          radius: Math.random() * 1.5 + 1
        });
      }
      particles.current = newParticles;
    };

    const animate = () => {
      const isDark = document.documentElement.classList.contains('dark');
      const theme = isDark ? COLORS.dark : COLORS.light;
      
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.current.forEach((p, i) => {
        // 1. Move particles
        p.x += p.vx;
        p.y += p.vy;

        // Bounce off edges
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        // 2. Interaction with Mouse
        const dxMouse = p.x - mouse.current.x;
        const dyMouse = p.y - mouse.current.y;
        const distMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse);

        if (distMouse < MOUSE_DIST) {
          // Subtle attraction to mouse
          p.x -= dxMouse * 0.01;
          p.y -= dyMouse * 0.01;
        }

        // 3. Draw Connections
        for (let j = i + 1; j < particles.current.length; j++) {
          const p2 = particles.current[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < CONNECTION_DIST) {
            // Lines get more opaque as dots get closer
            const opacity = 1 - dist / CONNECTION_DIST;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${theme.line}, ${opacity * 0.2})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }

        // 4. Draw Particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = theme.dot;
        ctx.fill();
      });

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
      <div className="absolute inset-0 bg-transparent [mask-image:radial-gradient(ellipse_at_center,black_70%,transparent_100%)]">
        <canvas ref={canvasRef} className="w-full h-full opacity-60" />
      </div>
    </div>
  );
};

export default KnowledgeConstellation;
import React, { useEffect, useRef } from 'react';

export default function ParticleBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Aerospace constellation palette
    const colors = [
      '#38BDF8', // orbital cyan
      '#FFFFFF', // starlight white
      '#60A5FA', // sky blue
      '#E66D81', // telemetry coral
      '#A78BFA', // nebula violet
      '#FBBF24'  // solar amber
    ];

    const particleCount = Math.floor(Math.min(width, 1600) / 15);
    const particles = [];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 2.5 + 2.5,
        color: colors[Math.floor(Math.random() * colors.length)],
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8
      });
    }

    const mouse = { x: null, y: null, maxDist: 190 };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('blur', handleMouseLeave);

    const maxDistance = 160;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw spiderlike connecting lines ONLY when hovering
      if (mouse.x !== null && mouse.y !== null) {
        const hoverZone = mouse.maxDist;

        for (let i = 0; i < particles.length; i++) {
          const dxMouseI = particles[i].x - mouse.x;
          const dyMouseI = particles[i].y - mouse.y;
          const distMouseI = Math.sqrt(dxMouseI * dxMouseI + dyMouseI * dyMouseI);

          if (distMouseI < hoverZone) {
            // Line from cursor to dot
            const alphaMouse = (1 - distMouseI / hoverZone) * 0.9;
            ctx.strokeStyle = `rgba(56, 189, 248, ${alphaMouse})`;
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();

            // Lines between dots inside the hovered area
            for (let j = i + 1; j < particles.length; j++) {
              const dxMouseJ = particles[j].x - mouse.x;
              const dyMouseJ = particles[j].y - mouse.y;
              const distMouseJ = Math.sqrt(dxMouseJ * dxMouseJ + dyMouseJ * dyMouseJ);

              if (distMouseJ < hoverZone) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < maxDistance) {
                  const alpha = (1 - dist / maxDistance) * 0.75;
                  ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
                  ctx.lineWidth = 1.3;
                  ctx.beginPath();
                  ctx.moveTo(particles[i].x, particles[i].y);
                  ctx.lineTo(particles[j].x, particles[j].y);
                  ctx.stroke();
                }
              }
            }
          }
        }
      }

      // Update and draw dots
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('blur', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 0
      }}
    />
  );
}

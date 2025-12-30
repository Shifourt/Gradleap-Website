import { motion } from 'framer-motion';

const FloatingParticles = () => {
  // Reduced to 15 particles for maximum performance
  const particles = Array.from({ length: 15 }).map((_, i) => ({
    id: i,
    x: Math.random() * 100,
    yStart: Math.random() * 100,
    size: Math.random() * 6 + 3, // Slightly smaller particles
    duration: Math.random() * 20 + 10,
    delay: Math.random() * 5,
    opacity: Math.random() * 0.5 + 0.1,
  }));

  return (
    <div className="absolute top-0 left-0 w-[25%] h-full overflow-hidden pointer-events-none z-0 block">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          // REMOVED: backdrop-blur-sm (This is the heavy part)
          // ADDED: simple background color with opacity
          className="absolute bg-primary rounded-full" 
          style={{
            left: `${particle.x}%`,
            width: particle.size,
            height: particle.size,
            opacity: particle.opacity * 0.4, // Lower opacity to make them subtle without blur
          }}
          initial={{ y: "110vh" }}
          animate={{ y: "-10vh" }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            ease: "linear",
            delay: -particle.delay * 5,
          }}
        />
      ))}
      
      {/* The static gradient lines are very cheap to render */}
      <div className="absolute left-[10%] top-0 w-[1px] h-full bg-gradient-to-b from-transparent via-primary/10 to-transparent" />
      <div className="absolute left-[20%] top-0 w-[1px] h-full bg-gradient-to-b from-transparent via-blue-500/10 to-transparent" />
    </div>
  );
};

export default FloatingParticles;
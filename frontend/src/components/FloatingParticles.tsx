import { motion } from 'framer-motion';

const FloatingParticles = () => {
  // Use slightly fewer particles for cleaner look
  const particles = Array.from({ length: 12 }).map((_, i) => ({
    id: i,
    x: Math.random() * 100,
    size: Math.random() * 4 + 2,
    duration: Math.random() * 15 + 10,
    delay: Math.random() * 5,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute bg-slate-900 dark:bg-white rounded-full opacity-10 dark:opacity-20"
          style={{
            left: `${particle.x}%`,
            width: particle.size,
            height: particle.size,
          }}
          initial={{ y: "100vh" }}
          animate={{ y: "-10vh" }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            ease: "linear",
            delay: -particle.delay,
          }}
        />
      ))}
    </div>
  );
};

export default FloatingParticles;
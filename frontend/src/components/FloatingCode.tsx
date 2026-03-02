import { motion } from "framer-motion";

const FloatingCode = () => {
  // We use standard colors for Dark Mode, but slightly darker shades for Light Mode so they are readable on white
  const codeLines = [
    { label: "1", text: "import { Future } from 'gradleap';", color: "text-purple-600 dark:text-purple-400" },
    { label: "2", text: "", color: "" },
    { label: "3", text: "const user = new Student({", color: "text-blue-600 dark:text-blue-400" },
    { label: "4", text: "  drive: 'infinite',", color: "text-emerald-600 dark:text-emerald-400" },
    { label: "5", text: "  goals: ['Dev', 'Research']", color: "text-emerald-600 dark:text-emerald-400" },
    { label: "6", text: "});", color: "text-blue-600 dark:text-blue-400" },
    { label: "7", text: "", color: "" },
    { label: "8", text: "await user.transform();", color: "text-amber-600 dark:text-amber-400" },
  ];

  return (
    // Positioned absolutely to the right, centered vertically
    <div className="absolute hidden md:block right-0 top-1/2 -translate-y-1/2 w-[50%] h-[60%] pointer-events-none z-0">
      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[5%] top-[15%]"
      >
        {/* Glow Effect - Adjusted for Light/Dark */}
        <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl blur-2xl opacity-10 dark:opacity-20" />
        
        {/* The Card Container */}
        {/* Light Mode: White bg, gray border, soft shadow */}
        {/* Dark Mode: Slate-950 bg, slate-800 border */}
        <div className="relative w-[340px] bg-white/90 dark:bg-slate-950/90 backdrop-blur-xl border border-slate-200 dark:border-slate-800/50 rounded-xl shadow-2xl dark:shadow-none overflow-hidden transition-colors duration-300">
          
          {/* Window Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 dark:border-slate-800/50 bg-slate-50/50 dark:bg-slate-900/50">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-amber-400" />
              <div className="w-3 h-3 rounded-full bg-emerald-400" />
            </div>
            <div className="text-[10px] font-mono text-slate-400 dark:text-slate-500 uppercase tracking-widest">TypeScript</div>
          </div>

          {/* Code Body */}
          <div className="p-5 font-mono text-sm leading-6">
            {codeLines.map((line, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.5 + i * 0.1 }}
                className="flex gap-4"
              >
                {/* Line Numbers */}
                <span className="text-slate-300 dark:text-slate-700 w-4 text-right select-none">{line.label}</span>
                {/* Code Text */}
                <span className={`${line.color} font-medium transition-colors duration-300`}>{line.text}</span>
              </motion.div>
            ))}
            
            {/* Blinking Cursor */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 1, repeat: Infinity, delay: 2.5 }}
              className="ml-8 w-2 h-4 bg-slate-400 dark:bg-blue-500 mt-1 inline-block align-middle"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default FloatingCode;
import { motion } from "framer-motion";

const FloatingCode = () => {
  const codeLines = [
    { label: "01", text: "class GradLeap {", color: "text-purple-400" },
    { label: "02", text: "  constructor() {", color: "text-blue-400" },
    { label: "03", text: "    this.skill = 'Software Eng';", color: "text-emerald-400" },
    { label: "04", text: "    this.status = 'Learning';", color: "text-emerald-400" },
    { label: "05", text: "  }", color: "text-blue-400" },
    { label: "06", text: "  async levelUp() {", color: "text-blue-400" },
    { label: "07", text: "    await this.practice();", color: "text-amber-400" },
    { label: "08", text: "  }", color: "text-blue-400" },
    { label: "09", text: "}", color: "text-purple-400" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 50, rotate: 2 }}
      animate={{ opacity: 1, x: 0, rotate: -2 }}
      transition={{ duration: 1, delay: 0.5 }}
      className="hidden lg:block absolute right-[-5%] top-[20%] w-[400px] bg-slate-900/80 backdrop-blur-xl border border-slate-700 rounded-lg shadow-2xl overflow-hidden font-mono text-sm z-0 select-none"
    >
      {/* Window Header */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-800 bg-slate-900/50">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500/80" />
          <div className="w-3 h-3 rounded-full bg-amber-500/80" />
          <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
        </div>
        <div className="text-slate-500 text-xs ml-4 italic">student_journey.js</div>
      </div>

      {/* Code Body */}
      <div className="p-6 space-y-1">
        {codeLines.map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1 + i * 0.1 }}
            className="flex gap-4"
          >
            <span className="text-slate-600 w-4 text-right">{line.label}</span>
            <span className={`${line.color} whitespace-pre`}>{line.text}</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default FloatingCode;
import { motion } from "framer-motion";

export function TypingIndicator() {
  return (
    <div className="flex w-full mb-6 justify-start">
      <div className="flex max-w-[75%] gap-3 flex-row">
        {/* Avatar */}
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#d4a574] to-[#b88a5c] text-white flex items-center justify-center flex-shrink-0 shadow-sm mt-1">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg>
        </div>

        <div className="bg-white border border-neutral-100 p-4 rounded-2xl rounded-tl-none shadow-md flex items-center gap-1.5 h-12">
          <motion.div 
            className="w-2 h-2 rounded-full bg-neutral-300"
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 0.6, repeat: Infinity, ease: "easeInOut", delay: 0 }}
          />
          <motion.div 
            className="w-2 h-2 rounded-full bg-neutral-300"
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 0.6, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
          />
          <motion.div 
            className="w-2 h-2 rounded-full bg-neutral-300"
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 0.6, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
          />
        </div>
      </div>
    </div>
  );
}

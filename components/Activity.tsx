"use client";
import { motion } from "framer-motion";

export default function Activity() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-black/40 p-4 rounded-2xl border border-white/10"
    >
      <h2 className="text-sm mb-3">Activity</h2>

      {/* fake graph */}
      <div className="flex gap-1 items-end h-16">
        {[30, 50, 20, 70, 40, 60, 80].map((h, i) => (
          <div
            key={i}
            style={{ height: `${h}%` }}
            className="w-2 bg-green-500/60 rounded"
          />
        ))}
      </div>
    </motion.section>
  );
}
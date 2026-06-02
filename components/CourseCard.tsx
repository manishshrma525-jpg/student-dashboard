"use client";

import { motion } from "framer-motion";

export default function CourseCard({ course }: any) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      transition={{ type: "spring", stiffness: 300 }}
      className="bg-zinc-900 p-4 rounded-lg"
    >
      <h3 className="text-sm font-medium text-white">
        {course.title}
      </h3>

      <div className="mt-3 h-2 bg-gray-700 rounded">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: course.progress + "%" }}
          className="h-full bg-blue-500 rounded"
        />
      </div>

      <p className="text-xs text-gray-400 mt-1">
        {course.progress}%
      </p>
    </motion.div>
  );
}
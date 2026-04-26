"use client";

import { motion, AnimatePresence } from "framer-motion";
import { FiCheck, FiAlertCircle, FiX } from "react-icons/fi";

export type ToastType = "success" | "error";

interface ToastProps {
  message: string;
  type: ToastType;
  isVisible: boolean;
  onClose: () => void;
}

export default function Toast({ message, type, isVisible, onClose }: ToastProps) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 bg-[var(--surface)] border border-[var(--border-color)] shadow-xl rounded-lg"
        >
          <div
            className={`flex items-center justify-center w-8 h-8 rounded-full ${
              type === "success"
                ? "bg-green-500/10 text-green-500"
                : "bg-red-500/10 text-red-500"
            }`}
          >
            {type === "success" ? <FiCheck size={16} /> : <FiAlertCircle size={16} />}
          </div>
          
          <p className="text-sm font-medium text-[var(--text-primary)] pr-4">
            {message}
          </p>
          
          <button
            onClick={onClose}
            className="p-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            aria-label="Close notification"
          >
            <FiX size={16} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

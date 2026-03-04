"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { StudentCardFront } from "./StudentCardFront";
import { StudentCardBack } from "./StudentCardBack";

export type Student = {
  name: string;
  course: string;
  enrollment: string;
  validity: string;
  photoUrl?: string;
};

type StudentCardProps = {
  student: Student;
  /** Controla o flip externamente (para sincronizar com dots, etc.) */
  isFlipped?: boolean;
  onFlipChange?: (flipped: boolean) => void;
};

export function StudentCard({
  student,
  isFlipped: controlledFlipped,
  onFlipChange,
}: StudentCardProps) {
  const [internalFlipped, setInternalFlipped] = useState(false);
  const isControlled = controlledFlipped !== undefined;
  const isFlipped = isControlled ? controlledFlipped : internalFlipped;
  const setIsFlipped = (next: boolean | ((prev: boolean) => boolean)) => {
    const value = typeof next === "function" ? next(isFlipped) : next;
    if (!isControlled) setInternalFlipped(value);
    onFlipChange?.(value);
  };

  return (
    <button
      type="button"
      onClick={() => setIsFlipped((prev) => !prev)}
      className="relative mx-auto block w-full max-w-sm cursor-pointer rounded-xl border-0 bg-transparent outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 md:max-w-md"
      aria-label="Virar carteirinha"
    >
      <div className="relative w-full aspect-[1.35] md:aspect-[1.6] [perspective:1200px]">
        <motion.div
          className="relative h-full w-full overflow-hidden rounded-xl border-2 border-slate-200"
          whileHover={{ scale: 1.02, boxShadow: "0 12px 32px rgba(15,23,42,0.25)" }}
          transition={{ type: "spring", stiffness: 300, damping: 24 }}
        >
          <motion.div
            className="relative h-full w-full"
            style={{ transformStyle: "preserve-3d" }}
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
          >
            <div
              className="absolute inset-0 [backface-visibility:hidden]"
              aria-hidden={isFlipped}
            >
              <StudentCardFront {...student} />
            </div>
            <div
              className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)]"
              aria-hidden={!isFlipped}
            >
              <StudentCardBack enrollment={student.enrollment} />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </button>
  );
}


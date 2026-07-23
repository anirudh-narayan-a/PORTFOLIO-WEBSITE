"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { Maximize2, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

type PhotoViewerProps = {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  badge?: string;
  overlay?: boolean;
};

export default function PhotoViewer({
  src,
  alt,
  className,
  imageClassName,
  badge = "View",
  overlay = true,
}: PhotoViewerProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className={cn(
          "group relative block h-full w-full overflow-hidden rounded-inherit text-left",
          className
        )}
        aria-label={`Open ${alt}`}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority
          className={cn(
            "object-cover transition duration-500 ease-out group-hover:scale-105",
            imageClassName
          )}
        />
        {overlay ? (
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent transition duration-300 group-hover:from-slate-950/20" />
        ) : null}
        <div className="absolute bottom-3 right-3 flex items-center gap-2 rounded-full border border-white/15 bg-slate-950/45 px-3 py-1.5 text-[10px] uppercase tracking-[0.25em] text-slate-100 backdrop-blur-md">
          <Maximize2 size={12} />
          {badge}
        </div>
      </button>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/85 p-3 backdrop-blur-xl sm:p-6"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: 16 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/15 bg-slate-950/80 p-2 shadow-[0_32px_140px_rgba(2,8,23,0.65)]"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-slate-950/60 text-slate-100 backdrop-blur-md transition hover:scale-105 hover:bg-slate-900/80"
                aria-label="Close preview"
              >
                <X size={18} />
              </button>
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.4rem] sm:aspect-[5/6]">
                <Image src={src} alt={alt} fill className="object-contain" priority />
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

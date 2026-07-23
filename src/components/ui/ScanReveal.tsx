"use client";

import type { ReactNode } from "react";

/**
 * Signature motif: a thin bright line sweeps across the element on hover,
 * echoing the biometric/spectral "scanning" theme that runs through the
 * actual project work (IR spectra, facial scans, packet inspection).
 */
export default function ScanReveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`group relative overflow-hidden ${className}`}>
      {children}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[150%] bg-gradient-to-r from-transparent via-signal/25 to-transparent opacity-0 transition-opacity duration-300 group-hover:translate-x-[350%] group-hover:opacity-100"
        style={{ transition: "transform 1.1s cubic-bezier(0.22,1,0.36,1), opacity 0.3s" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px scale-x-0 bg-signal/50 transition-transform duration-500 group-hover:scale-x-100"
      />
    </div>
  );
}

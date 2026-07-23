export default function Aurora() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden noise">
      {/* Blueprint grid */}
      <div className="absolute inset-0 grid-overlay opacity-30 [mask-image:radial-gradient(ellipse_80%_60%_at_50%_10%,black,transparent)]" />

      {/* Primary cyan orb — top-center */}
      <div
        className="absolute -top-56 left-1/2 h-[700px] w-[900px] -translate-x-1/2 animate-aurora-drift rounded-full blur-[120px] opacity-25"
        style={{ background: "radial-gradient(closest-side, #FF2445, transparent)" }}
      />

      {/* Violet orb — top-right */}
      <div
        className="absolute -top-32 -right-48 h-[500px] w-[600px] rounded-full blur-[100px] opacity-20 animate-orb"
        style={{
          background: "radial-gradient(closest-side, #FF4D2E, transparent)",
          animationDelay: "-7s",
        }}
      />

      {/* Amber/gold accent — subtle bottom-left */}
      <div
        className="absolute bottom-0 -left-24 h-[300px] w-[400px] rounded-full blur-[90px] opacity-10 animate-orb"
        style={{
          background: "radial-gradient(closest-side, #B71332, transparent)",
          animationDelay: "-14s",
        }}
      />

      {/* Second violet orb — mid left */}
      <div
        className="absolute top-1/2 -left-32 h-[400px] w-[400px] rounded-full blur-[100px] opacity-12 animate-aurora-drift"
        style={{
          background: "radial-gradient(closest-side, #C91639, transparent)",
          animationDelay: "-11s",
        }}
      />

      {/* Scan sweep line — signature motif */}
      <div className="absolute inset-x-0 top-[38%] h-px overflow-hidden opacity-40">
        <div className="h-full w-1/4 animate-scan-sweep bg-gradient-to-r from-transparent via-signal to-transparent" />
      </div>

      {/* Second, delayed scan line */}
      <div className="absolute inset-x-0 top-[62%] h-px overflow-hidden opacity-20">
        <div
          className="h-full w-1/6 animate-scan-sweep bg-gradient-to-r from-transparent via-violet to-transparent"
          style={{ animationDelay: "-1.5s" }}
        />
      </div>
    </div>
  );
}

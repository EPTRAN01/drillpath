/** Soft magical atmosphere — orbs, sigil grid, drifting motes */
export function HubAtmosphere({ dense = false }: { dense?: boolean }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 sigil-grid opacity-70" />
      <div
        className={`absolute rounded-full bg-mana/40 blur-3xl animate-float ${
          dense ? "-left-20 top-8 size-72" : "-left-16 top-10 size-52"
        }`}
      />
      <div
        className={`absolute rounded-full bg-teal/25 blur-3xl animate-float-alt ${
          dense ? "-right-16 top-32 size-80" : "-right-12 top-36 size-60"
        }`}
      />
      <div className="absolute bottom-10 left-1/3 size-40 rounded-full bg-leaf/25 blur-3xl animate-float" />
      <div className="absolute inset-0 grain opacity-[0.05]" />

      {/* Drifting mana motes */}
      {[
        { left: "12%", delay: "0s", size: "size-1.5" },
        { left: "28%", delay: "1.4s", size: "size-1" },
        { left: "47%", delay: "0.6s", size: "size-1.5" },
        { left: "63%", delay: "2.1s", size: "size-1" },
        { left: "78%", delay: "1.1s", size: "size-2" },
        { left: "88%", delay: "2.8s", size: "size-1" },
      ].map((mote) => (
        <span
          key={mote.left}
          className={`absolute bottom-[18%] rounded-full bg-mana/80 animate-mote ${mote.size}`}
          style={{ left: mote.left, animationDelay: mote.delay }}
        />
      ))}
    </div>
  );
}

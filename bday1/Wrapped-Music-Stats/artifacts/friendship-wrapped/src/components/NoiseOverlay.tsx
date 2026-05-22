export function NoiseOverlay() {
  return (
    <>
      <svg className="hidden">
        <filter id="noiseFilter">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.6"
            stitchTiles="stitch"
          />
        </filter>
      </svg>
      <div
        className="fixed inset-0 pointer-events-none z-[100] opacity-[0.08]"
        style={{ filter: "url(#noiseFilter)" }}
      ></div>
    </>
  );
}

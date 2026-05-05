/** Top scroll progress bar + rotated side year indicator. */
export default function ScrollProgress() {
  return (
    <>
      <div id="progress" className="fixed top-0 left-0 h-0.5 bg-accent z-[60] w-0 transition-[width] duration-100 linear" />
      <div
        id="sideYear"
        className="fixed left-5 top-1/2 z-30 pointer-events-none font-mono text-[10px] uppercase text-ink-mute opacity-0 transition-opacity duration-500"
        style={{ transform: 'translateY(-50%) rotate(-90deg)', transformOrigin: 'left center', letterSpacing: '0.3em' }}
      >
        SEIT 1952 · GRASSAU · CHIEMGAU
        <span className="inline-block w-[30px] h-px bg-current align-middle ml-3.5" />
      </div>
      <style>{`#sideYear.show { opacity: 1; }`}</style>
    </>
  );
}

export function Crosshair() {
  return (
    <div className="fixed inset-0 pointer-events-none flex items-center justify-center z-30">
      <div className="relative w-6 h-6">
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-white/70 -translate-y-1/2" />
        <div className="absolute left-1/2 top-0 h-full w-0.5 bg-white/70 -translate-x-1/2" />
        <div className="absolute top-1/2 left-1/2 w-1.5 h-1.5 bg-white/90 rounded-full -translate-x-1/2 -translate-y-1/2" />
      </div>
    </div>
  );
}

export function FPSControls({ isLocked, showHelp, onToggleHelp }) {
  if (isLocked && !showHelp) return null;
  
  return (
    <div className="fixed inset-0 flex items-center justify-center z-40 bg-black/50 pointer-events-none">
      <div className="bg-black/80 backdrop-blur-md rounded-2xl p-8 border border-purple-500/30 text-center">
        <h2 className="text-2xl font-bold text-white mb-4">Click to Play</h2>
        <p className="text-gray-400 mb-6">Click anywhere to enable mouse look</p>
        <div className="space-y-2 text-sm text-gray-300">
          <p><span className="text-white font-semibold">WASD</span> - Move</p>
          <p><span className="text-white font-semibold">Shift</span> - Run</p>
          <p><span className="text-white font-semibold">Mouse</span> - Look around</p>
          <p><span className="text-white font-semibold">ESC</span> - Release mouse</p>
        </div>
      </div>
    </div>
  );
}

export function SettingsButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-4 right-4 z-50 bg-black/60 hover:bg-black/80 backdrop-blur-sm border border-purple-500/30 rounded-lg p-3 transition-all"
    >
      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    </button>
  );
}

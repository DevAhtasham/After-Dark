import { useMemo } from 'react';

const BUILDING_POSITIONS = [
  { id: 'HOME', x: 62.5, y: 37.5, color: '#4ade80', label: 'H' },
  { id: 'SCHOOL', x: 30, y: 65, color: '#60a5fa', label: 'S' },
  { id: 'UNIVERSITY', x: 30, y: 30, color: '#818cf8', label: 'U' },
  { id: 'HOSPITAL', x: 75, y: 70, color: '#ef4444', label: '+' },
  { id: 'CAFE', x: 37.5, y: 42.5, color: '#ec4899', label: 'C' },
  { id: 'WORKPLACE', x: 72.5, y: 55, color: '#f59e0b', label: 'W' },
  { id: 'ENTERTAINMENT', x: 25, y: 80, color: '#a855f7', label: 'E' },
];

export function Minimap({ playerPosition, currentLocation }) {
  const playerMapPos = useMemo(() => {
    const x = ((playerPosition[0] + 100) / 200) * 100;
    const y = ((playerPosition[2] + 100) / 200) * 100;
    return { x: Math.max(5, Math.min(95, x)), y: Math.max(5, Math.min(95, 100 - y)) };
  }, [playerPosition]);

  return (
    <div className="fixed bottom-4 left-4 z-20">
      <div className="w-40 h-40 bg-black/70 backdrop-blur-md rounded-xl border border-purple-500/30 overflow-hidden">
        <div className="relative w-full h-full">
          <div className="absolute inset-0 bg-gradient-to-br from-green-900/50 to-green-800/30" />
          
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
            <line x1="50" y1="0" x2="50" y2="100" stroke="#444" strokeWidth="2" />
            <line x1="0" y1="50" x2="100" y2="50" stroke="#444" strokeWidth="2" />
            <line x1="75" y1="0" x2="75" y2="100" stroke="#444" strokeWidth="1" />
            <line x1="25" y1="0" x2="25" y2="100" stroke="#444" strokeWidth="1" />
            <line x1="0" y1="25" x2="100" y2="25" stroke="#444" strokeWidth="1" />
            <line x1="0" y1="75" x2="100" y2="75" stroke="#444" strokeWidth="1" />
          </svg>

          {BUILDING_POSITIONS.map((building) => (
            <div
              key={building.id}
              className={`absolute w-4 h-4 rounded-sm flex items-center justify-center text-[8px] font-bold transform -translate-x-1/2 -translate-y-1/2 transition-all ${
                currentLocation === building.id ? 'ring-2 ring-white scale-125' : ''
              }`}
              style={{
                left: `${building.x}%`,
                top: `${building.y}%`,
                backgroundColor: building.color,
              }}
            >
              {building.label}
            </div>
          ))}

          <div
            className="absolute w-3 h-3 bg-white rounded-full transform -translate-x-1/2 -translate-y-1/2 shadow-lg animate-pulse"
            style={{
              left: `${playerMapPos.x}%`,
              top: `${playerMapPos.y}%`,
            }}
          >
            <div className="absolute inset-0 bg-primary rounded-full animate-ping opacity-50" />
          </div>
        </div>

        <div className="absolute bottom-1 left-1 right-1 flex justify-center">
          <span className="text-[8px] text-gray-400 bg-black/50 px-1 rounded">MINIMAP</span>
        </div>
      </div>
    </div>
  );
}

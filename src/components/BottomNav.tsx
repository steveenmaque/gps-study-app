import { BarChart3, Compass, Gamepad2, RotateCcw } from 'lucide-react';

export type NavTab = 'ruta' | 'repaso' | 'simulador' | 'progreso';

interface BottomNavProps {
  activeTab: NavTab;
  rescueCount: number;
  onNavigate: (hash: string) => void;
}

const TABS: Array<{ id: NavTab; label: string; hash: string; icon: typeof Compass }> = [
  { id: 'ruta', label: 'Ruta', hash: '#/', icon: Compass },
  { id: 'repaso', label: 'Repaso', hash: '#/repaso', icon: RotateCcw },
  { id: 'simulador', label: 'Simulador', hash: '#/simulador', icon: Gamepad2 },
  { id: 'progreso', label: 'Progreso', hash: '#/progreso', icon: BarChart3 },
];

export function BottomNav({ activeTab, rescueCount, onNavigate }: BottomNavProps) {
  return (
    <nav
      aria-label="Navegación principal"
      className="fixed bottom-0 inset-x-0 z-30 border-t border-slate-800 bg-[#0B1120]/95 backdrop-blur-md pb-safe"
    >
      <div className="mx-auto grid max-w-2xl grid-cols-4">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onNavigate(tab.hash)}
              className={`relative flex min-h-[52px] flex-col items-center justify-center gap-0.5 text-[11px] font-semibold transition-colors ${
                isActive ? 'text-sky-400' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{tab.label}</span>
              {tab.id === 'repaso' && rescueCount > 0 && (
                <span className="absolute top-1.5 right-[22%] inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-amber-500 px-1 text-[10px] font-bold text-slate-950">
                  {rescueCount}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}

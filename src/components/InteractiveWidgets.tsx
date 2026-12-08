import React, { useState } from 'react';
import {
  Activity,
  CheckCircle2,
  MapPin,
  Radio,
  Sliders,
  Sparkles,
  Swords,
  Shield,
  Users,
  MailCheck,
  RotateCcw,
} from 'lucide-react';

/* ============================================================================
 * 1. MANONG-AIDE: Interactive Booking State Machine & GPS Cadence Simulator
 * ============================================================================ */
const BOOKING_STAGES = [
  { key: 'Requested', status: 'Open Pool Broadcast', gps: '60s Idle', distance: '1.4 km (OSRM)', lock: 'Available' },
  { key: 'Accepted', status: 'Atomic Claim Locked', gps: '15s Active', distance: '1.4 km (OSRM)', lock: 'Busy Guard ON' },
  { key: 'On the Way', status: 'En Route to Condo', gps: '15s Active', distance: '0.6 km (OSRM)', lock: 'Busy Guard ON' },
  { key: 'In Progress', status: 'Live Job Timer Running', gps: '15s Active', distance: 'On-Site', lock: 'Busy Guard ON' },
  { key: 'Billing', status: 'Camera Proof + Magic-Byte', gps: '15s Active', distance: 'Private Bucket', lock: 'RLS Verified' },
  { key: 'Completed', status: 'Disbursement Queued', gps: '60s Idle', distance: 'Archived', lock: 'Lock Released' },
] as const;

export const ManongAideWidget: React.FC = () => {
  const [stageIdx, setStageIdx] = useState(1);
  const [online, setOnline] = useState(true);
  const stage = BOOKING_STAGES[stageIdx];
  const isActiveJob = stageIdx >= 1 && stageIdx <= 4;

  const advanceStage = () => {
    setStageIdx((prev) => (prev + 1) % BOOKING_STAGES.length);
  };

  return (
    <div className="w-full max-w-md p-6 rounded-2xl bg-[#1c1815] border border-[#8C7764]/45 shadow-2xl space-y-4 text-left font-mono">
      <div className="flex items-center justify-between pb-3 border-b border-[#8C7764]/20">
        <div className="flex items-center gap-2">
          <span
            className={`w-2.5 h-2.5 rounded-full ${
              online ? 'bg-[#86efac] animate-pulse' : 'bg-[#BFAC95]/50'
            }`}
          />
          <span className="text-sm uppercase font-bold text-[#f7f2ec]">Manong_Aide_Sim</span>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            disabled={isActiveJob}
            onClick={() => setOnline((v) => !v)}
            className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border transition-colors ${
              isActiveJob
                ? 'border-[#8C7764]/30 text-[#D9CEC5]/45 cursor-not-allowed'
                : online
                  ? 'border-[#86efac]/50 bg-[#86efac]/10 text-[#86efac] hover:bg-[#86efac]/20'
                  : 'border-[#BFAC95]/40 bg-[#BFAC95]/10 text-[#BFAC95] hover:bg-[#BFAC95]/20'
            }`}
            title={isActiveJob ? 'Availability locked during active job' : 'Toggle Aide Availability'}
          >
            {isActiveJob ? 'Locked (Active)' : online ? 'Online' : 'On Break'}
          </button>
          <a
            href="https://www.manongph.com"
            target="_blank"
            rel="noreferrer"
            className="text-xs text-[#D9C6B0] hover:text-[#f7f2ec] underline underline-offset-4 font-semibold"
          >
            manongph.com
          </a>
        </div>
      </div>

      {/* Interactive State Stepper */}
      <div>
        <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-[#D9CEC5]/65 mb-2">
          <span>Click any state to simulate lifecycle</span>
          <span className="text-[#D9C6B0]">{stageIdx + 1}/{BOOKING_STAGES.length}</span>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {BOOKING_STAGES.map((s, idx) => (
            <button
              key={s.key}
              type="button"
              onClick={() => setStageIdx(idx)}
              className={`px-2 py-1.5 rounded text-[11px] font-semibold border transition-all text-center ${
                idx === stageIdx
                  ? 'bg-[#BFAC95] text-[#0e0c0b] border-[#D9C6B0] shadow-sm'
                  : idx < stageIdx
                    ? 'bg-[#2a231e] text-[#D9C6B0] border-[#8C7764]/40 hover:border-[#BFAC95]'
                    : 'bg-[#14110f] text-[#D9CEC5]/65 border-white/5 hover:border-[#8C7764]/40'
              }`}
            >
              {s.key}
            </button>
          ))}
        </div>
      </div>

      {/* Live Reactive Telemetry */}
      <div className="grid grid-cols-2 gap-3">
        <div className="p-3 rounded-lg bg-[#14110f] border border-white/5">
          <div className="text-[11px] text-[#D9CEC5]/65 flex items-center gap-1">
            <Radio className="w-3 h-3 text-[#BFAC95]" />
            GPS Cadence
          </div>
          <div className="text-lg font-bold text-[#D9C6B0] mt-0.5">{stage.gps}</div>
          <div className="text-[11px] text-[#D9CEC5]/50">private aide_locations</div>
        </div>
        <div className="p-3 rounded-lg bg-[#14110f] border border-white/5">
          <div className="text-[11px] text-[#D9CEC5]/65 flex items-center gap-1">
            <MapPin className="w-3 h-3 text-[#BFAC95]" />
            Routing / Storage
          </div>
          <div className="text-lg font-bold text-[#BFAC95] mt-0.5 truncate">{stage.distance}</div>
          <div className="text-[11px] text-[#D9CEC5]/50">{stage.lock}</div>
        </div>
      </div>

      <div className="flex items-center justify-between pt-1 gap-3">
        <span className="text-xs text-[#e2d7cc]/85 truncate">{stage.status}</span>
        <button
          type="button"
          onClick={advanceStage}
          className="px-3 py-1.5 rounded-md bg-[#2a231e] hover:bg-[#BFAC95] text-[#D9C6B0] hover:text-[#0e0c0b] border border-[#8C7764]/45 text-xs font-bold transition-colors shrink-0"
        >
          {stageIdx === BOOKING_STAGES.length - 1 ? 'Reset Flow ↻' : 'Next State →'}
        </button>
      </div>
    </div>
  );
};

/* ============================================================================
 * 2. FYI DASHBOARD: Interactive Workload & Grade Forecaster
 * ============================================================================ */
export const FYIPredictorWidget: React.FC = () => {
  const [difficulty, setDifficulty] = useState(7);
  const [currentGpa, setCurrentGpa] = useState(3.7);
  const [terrorProf, setTerrorProf] = useState(false);

  // Interactive approximation reflecting Random Forest feature trends
  const predictedHours = Math.max(
    1.5,
    Number((1.8 + difficulty * 1.45 + (terrorProf ? 3.2 : 0) - (currentGpa - 3.0) * 1.1).toFixed(1))
  );
  const rawGpa = currentGpa - (difficulty - 5) * 0.06 - (terrorProf ? 0.25 : 0);
  const clampedGpa = Math.min(4.0, Math.max(1.0, Math.round(rawGpa * 2) / 2));
  const effortPct = Math.min(100, Math.round((predictedHours / 20) * 100));

  return (
    <div className="w-full max-w-md p-6 rounded-2xl bg-[#1c1815] border border-[#8C7764]/45 shadow-2xl space-y-4 text-left font-mono">
      <div className="flex items-center justify-between pb-3 border-b border-[#8C7764]/20">
        <div className="flex items-center gap-2">
          <Sliders className="w-4 h-4 text-[#BFAC95]" />
          <span className="text-sm uppercase font-bold text-[#f7f2ec]">FYI_Live_Predictor</span>
        </div>
        <span className="text-xs text-[#D9C6B0] font-semibold">Interactive RF Demo</span>
      </div>

      {/* Sliders */}
      <div className="space-y-3.5 text-xs">
        <div>
          <div className="flex justify-between mb-1">
            <span className="text-[#D9CEC5]/80">Task Difficulty</span>
            <span className="text-[#D9C6B0] font-bold">{difficulty} / 10</span>
          </div>
          <input
            type="range"
            min={1}
            max={10}
            value={difficulty}
            onChange={(e) => setDifficulty(Number(e.target.value))}
            aria-label="Task Difficulty"
            className="w-full accent-[#BFAC95] cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between mb-1">
            <span className="text-[#D9CEC5]/80">Current Subject GPA</span>
            <span className="text-[#D9C6B0] font-bold">{currentGpa.toFixed(1)}</span>
          </div>
          <input
            type="range"
            min={2.0}
            max={4.0}
            step={0.1}
            value={currentGpa}
            onChange={(e) => setCurrentGpa(Number(e.target.value))}
            aria-label="Current Subject GPA"
            className="w-full accent-[#BFAC95] cursor-pointer"
          />
        </div>

        <button
          type="button"
          onClick={() => setTerrorProf((v) => !v)}
          className={`w-full flex items-center justify-between px-3.5 py-2 rounded-lg border text-xs transition-all ${
            terrorProf
              ? 'bg-[#BFAC95]/20 border-[#BFAC95] text-[#f7f2ec]'
              : 'bg-[#14110f] border-white/10 text-[#D9CEC5]/75 hover:border-[#8C7764]/50'
          }`}
        >
          <span>&ldquo;Terror Professor&rdquo; Modifier</span>
          <span className={`font-bold ${terrorProf ? 'text-[#D9C6B0]' : 'text-[#D9CEC5]/45'}`}>
            {terrorProf ? 'ON (+3.2h / -0.25)' : 'OFF'}
          </span>
        </button>
      </div>

      {/* Live Forecast Output */}
      <div className="grid grid-cols-2 gap-3 pt-1">
        <div className="p-3.5 rounded-lg bg-[#14110f] border border-white/5">
          <div className="text-[11px] text-[#D9CEC5]/65">Predicted Effort</div>
          <div className="text-2xl font-bold text-[#D9C6B0] mt-0.5">{predictedHours} hrs</div>
          <div className="w-full h-1.5 rounded-full bg-[#2a231e] mt-2 overflow-hidden">
            <div
              className="h-full bg-[#BFAC95] transition-all duration-300"
              style={{ width: `${effortPct}%` }}
            />
          </div>
        </div>
        <div className="p-3.5 rounded-lg bg-[#14110f] border border-white/5">
          <div className="text-[11px] text-[#D9CEC5]/65">Forecast Grade</div>
          <div className="text-2xl font-bold text-[#86efac] mt-0.5">{clampedGpa.toFixed(1)} GPA</div>
          <div className="text-[11px] text-[#D9CEC5]/50 mt-1">R²=0.68 · 5-Fold CV</div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * 3. VGC DECISION LAB: Interactive Simultaneous-Move Nash Payoff Heatmap
 * ============================================================================ */
type Playstyle = 'Nash' | 'Aggressive' | 'Safe';

const P1_ACTIONS = ['Fake Out + Tailwind', 'Tera Blast + Protect', 'Parting Shot + Setup'];
const P2_ACTIONS = ['Double Protect', 'Hyper Off. Spread', 'Switch + Redirect'];

const PAYOFF_MATRIX: number[][] = [
  [0.62, 0.44, 0.71],
  [0.51, 0.78, 0.39],
  [0.83, 0.28, 0.64],
];

const MIXED_STRAT: Record<Playstyle, number[]> = {
  Nash: [42, 37, 21],
  Aggressive: [18, 68, 14],
  Safe: [56, 15, 29],
};

export const VgcNashWidget: React.FC = () => {
  const [playstyle, setPlaystyle] = useState<Playstyle>('Nash');
  const [selectedCell, setSelectedCell] = useState<[number, number]>([1, 1]);

  const [r, c] = selectedCell;
  const ev = PAYOFF_MATRIX[r][c];
  const probs = MIXED_STRAT[playstyle];

  const cellColor = (val: number) => {
    if (val >= 0.7) return 'bg-[#86efac]/25 border-[#86efac]/50 text-[#f7f2ec]';
    if (val >= 0.5) return 'bg-[#BFAC95]/25 border-[#BFAC95]/55 text-[#f7f2ec]';
    return 'bg-[#e0533c]/20 border-[#e0533c]/45 text-[#f0d5cf]';
  };

  return (
    <div className="w-full max-w-md p-6 rounded-2xl bg-[#1c1815] border border-[#8C7764]/45 shadow-2xl space-y-4 text-left font-mono">
      <div className="flex items-center justify-between pb-3 border-b border-[#8C7764]/20">
        <div className="flex items-center gap-2">
          <Swords className="w-4 h-4 text-[#BFAC95]" />
          <span className="text-sm uppercase font-bold text-[#f7f2ec]">Nash_LP_Matrix</span>
        </div>
        <a
          href="https://vgc-decision-lab.onrender.com/"
          target="_blank"
          rel="noreferrer"
          className="text-xs text-[#86efac] hover:text-[#f7f2ec] underline underline-offset-4 font-semibold"
        >
          ● Live on Render
        </a>
      </div>

      {/* Opponent Playstyle Toggle */}
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] uppercase tracking-wider text-[#D9CEC5]/65">Opp Profile:</span>
        <div className="flex gap-1.5">
          {(['Nash', 'Aggressive', 'Safe'] as Playstyle[]).map((style) => (
            <button
              key={style}
              type="button"
              onClick={() => setPlaystyle(style)}
              className={`px-2.5 py-1 rounded text-[11px] font-bold transition-colors ${
                playstyle === style
                  ? 'bg-[#BFAC95] text-[#0e0c0b]'
                  : 'bg-[#14110f] text-[#D9CEC5]/75 border border-white/10 hover:border-[#BFAC95]/50'
              }`}
            >
              {style}
            </button>
          ))}
        </div>
      </div>

      {/* 3x3 Interactive Payoff Heatmap */}
      <div className="space-y-1.5">
        <div className="grid grid-cols-4 gap-1.5 text-[10px] text-[#D9CEC5]/60 text-center">
          <div className="text-left">P1 \ P2</div>
          {P2_ACTIONS.map((a) => (
            <div key={a} className="truncate" title={a}>
              {a.split(' ')[0]}
            </div>
          ))}
        </div>
        {P1_ACTIONS.map((rowName, ri) => (
          <div key={rowName} className="grid grid-cols-4 gap-1.5 items-center">
            <div className="text-[11px] text-[#D9C6B0] truncate pr-1" title={rowName}>
              <span className="font-bold text-[#f7f2ec]">{probs[ri]}%</span> {rowName.split(' ')[0]}
            </div>
            {PAYOFF_MATRIX[ri].map((val, ci) => {
              const active = r === ri && c === ci;
              return (
                <button
                  key={ci}
                  type="button"
                  onClick={() => setSelectedCell([ri, ci])}
                  className={`py-2 rounded border text-xs font-bold transition-all ${cellColor(val)} ${
                    active ? 'ring-2 ring-[#f7f2ec] scale-105' : 'opacity-85 hover:opacity-100'
                  }`}
                >
                  {Math.round(val * 100)}%
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {/* Selected Cell Inspector */}
      <div className="p-3 rounded-lg bg-[#14110f] border border-white/5 text-xs space-y-1">
        <div className="flex justify-between">
          <span className="text-[#D9CEC5]/70">Selected Joint Turn:</span>
          <span className="text-[#86efac] font-bold">Win EV {Math.round(ev * 100)}%</span>
        </div>
        <div className="text-[#f7f2ec] truncate">
          P1: <span className="text-[#D9C6B0]">{P1_ACTIONS[r]}</span>
        </div>
        <div className="text-[#f7f2ec] truncate">
          P2: <span className="text-[#BFAC95]">{P2_ACTIONS[c]}</span>
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] text-[#D9CEC5]/65">
        <span>NNUE Val Acc: <strong className="text-[#D9C6B0]">89.7%</strong></span>
        <span>6v6 Preview: <strong className="text-[#BFAC95]">&lt;200ms</strong></span>
      </div>
    </div>
  );
};

/* ============================================================================
 * 4. FABLAB ECOSYSTEM: Interactive Role Portal & Live Machine Reservation
 * ============================================================================ */
type FabRole = 'Client' | 'Maker' | 'Admin';

interface MachineItem {
  id: string;
  name: string;
  status: 'Available' | 'In Use' | 'Reserved';
}

const INITIAL_MACHINES: MachineItem[] = [
  { id: 'prusa', name: 'Prusa MK4 3D Printer', status: 'Available' },
  { id: 'laser', name: 'Epilog Laser Cutter', status: 'In Use' },
  { id: 'cnc', name: 'ShopBot CNC Router', status: 'Available' },
];

export const FabLabWidget: React.FC = () => {
  const [role, setRole] = useState<FabRole>('Client');
  const [machines, setMachines] = useState<MachineItem[]>(INITIAL_MACHINES);
  const [toast, setToast] = useState<string | null>(null);

  const toggleMachine = (id: string) => {
    setMachines((prev) =>
      prev.map((m) => {
        if (m.id !== id) return m;
        if (role === 'Admin') {
          const next = m.status === 'Available' ? 'In Use' : 'Available';
          setToast(`Admin toggled ${m.name} → ${next}`);
          return { ...m, status: next };
        }
        if (m.status === 'Available') {
          setToast(`Reserved ${m.name} • Python email dispatched`);
          return { ...m, status: 'Reserved' };
        }
        if (m.status === 'Reserved') {
          setToast(`Cancelled reservation for ${m.name}`);
          return { ...m, status: 'Available' };
        }
        setToast(`${m.name} currently in use — queued`);
        return m;
      })
    );
  };

  return (
    <div className="w-full max-w-md p-6 rounded-2xl bg-[#1c1815] border border-[#8C7764]/45 shadow-2xl space-y-4 text-left font-mono">
      <div className="flex items-center justify-between pb-3 border-b border-[#8C7764]/20">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-[#86efac]" />
          <span className="text-sm uppercase font-bold text-[#f7f2ec]">FabLab_Ecosystem</span>
        </div>
        <a
          href="https://fab-lab-attendance-management-syste.vercel.app/"
          target="_blank"
          rel="noreferrer"
          className="text-xs text-[#86efac] hover:text-[#f7f2ec] underline underline-offset-4 font-semibold"
        >
          ● Live on Vercel
        </a>
      </div>

      {/* Role Portal Switcher */}
      <div>
        <div className="text-[11px] uppercase tracking-wider text-[#D9CEC5]/65 mb-2 flex items-center gap-1.5">
          <Users className="w-3.5 h-3.5 text-[#BFAC95]" />
          <span>Switch Active Role Portal</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {(['Client', 'Maker', 'Admin'] as FabRole[]).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => {
                setRole(r);
                setToast(`Switched view to ${r} Portal`);
              }}
              className={`py-2 rounded-lg border text-xs font-bold transition-all ${
                role === r
                  ? 'bg-[#BFAC95] text-[#0e0c0b] border-[#D9C6B0]'
                  : 'bg-[#14110f] text-[#D9C6B0] border-white/10 hover:border-[#BFAC95]/50'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Machine Queue */}
      <div className="space-y-2">
        {machines.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => toggleMachine(m.id)}
            className="w-full p-3 rounded-lg bg-[#14110f] hover:bg-[#191512] border border-white/5 hover:border-[#BFAC95]/40 flex items-center justify-between text-xs transition-all"
          >
            <span className="text-[#f7f2ec] font-medium truncate pr-2">{m.name}</span>
            <span
              className={`px-2 py-0.5 rounded text-[11px] font-bold shrink-0 ${
                m.status === 'Available'
                  ? 'bg-[#86efac]/15 text-[#86efac]'
                  : m.status === 'Reserved'
                    ? 'bg-[#BFAC95]/20 text-[#D9C6B0]'
                    : 'bg-[#8C7764]/25 text-[#D9CEC5]/70'
              }`}
            >
              {m.status === 'Available'
                ? role === 'Admin'
                  ? 'Toggle'
                  : 'Reserve +'
                : m.status}
            </span>
          </button>
        ))}
      </div>

      {/* Dispatch Status */}
      <div className="flex items-center justify-between gap-2 text-[11px] text-[#D9C6B0] bg-[#14110f] px-3 py-2 rounded border border-[#8C7764]/25 min-h-[34px]">
        <span className="flex items-center gap-1.5 truncate">
          <MailCheck className="w-3.5 h-3.5 text-[#86efac] shrink-0" />
          <span className="truncate">{toast || `Click a machine as ${role} to test queue sync`}</span>
        </span>
        <button
          type="button"
          onClick={() => {
            setMachines(INITIAL_MACHINES);
            setToast(null);
          }}
          aria-label="Reset machines"
          className="text-[#D9CEC5]/60 hover:text-[#f7f2ec] shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};

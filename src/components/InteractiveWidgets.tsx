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
    <div className="w-full max-w-md p-6 rounded-2xl bg-raised border border-mocha/45 shadow-2xl space-y-4 text-left font-mono">
      <div className="flex items-center justify-between pb-3 border-b border-mocha/20">
        <div className="flex items-center gap-2">
          <span
            className={`w-2.5 h-2.5 rounded-full ${
              online ? 'bg-sage animate-pulse' : 'bg-clay/50'
            }`}
          />
          <span className="text-sm uppercase font-bold text-cream">Manong_Aide_Sim</span>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            disabled={isActiveJob}
            onClick={() => setOnline((v) => !v)}
            className={`min-h-[38px] px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
              isActiveJob
                ? 'border-mocha/30 text-hush cursor-not-allowed'
                : online
                  ? 'border-sage/50 bg-sage/10 text-sage hover:bg-sage/20'
                  : 'border-clay/40 bg-clay/10 text-clay hover:bg-clay/20'
            }`}
            title={isActiveJob ? 'Availability locked during active job' : 'Toggle Aide Availability'}
          >
            {isActiveJob ? 'Locked (Active)' : online ? 'Online' : 'On Break'}
          </button>
          <a
            href="https://www.manongph.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-sand hover:text-cream underline underline-offset-4 font-semibold"
          >
            manongph.com
          </a>
        </div>
      </div>

      {isActiveJob && (
        <p className="text-xs text-hush leading-snug">
          Availability is locked while a booking is active — select <span className="text-sand">Completed</span> to toggle break mode.
        </p>
      )}

      {/* Interactive State Stepper */}
      <div>
        <div className="flex items-center justify-between text-xs uppercase tracking-wider text-hush mb-2">
          <span>Click any state to simulate lifecycle</span>
          <span className="text-sand">{stageIdx + 1}/{BOOKING_STAGES.length}</span>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {BOOKING_STAGES.map((s, idx) => (
            <button
              key={s.key}
              type="button"
              onClick={() => setStageIdx(idx)}
              className={`min-h-[40px] px-2 py-2 rounded text-xs font-semibold border transition-all text-center ${
                idx === stageIdx
                  ? 'bg-clay text-canvas border-sand shadow-sm'
                  : idx < stageIdx
                    ? 'bg-raised2 text-sand border-mocha/40 hover:border-clay'
                    : 'bg-surface text-hush border-white/5 hover:border-mocha/40'
              }`}
            >
              {s.key}
            </button>
          ))}
        </div>
      </div>

      {/* Live Reactive Telemetry */}
      <div className="grid grid-cols-2 gap-3">
        <div className="p-3 rounded-lg bg-surface border border-white/5">
          <div className="text-xs text-hush flex items-center gap-1">
            <Radio className="w-3 h-3 text-clay" />
            GPS Cadence
          </div>
          <div className="text-lg font-bold text-sand mt-0.5">{stage.gps}</div>
          <div className="text-xs text-hush">private aide_locations</div>
        </div>
        <div className="p-3 rounded-lg bg-surface border border-white/5">
          <div className="text-xs text-hush flex items-center gap-1">
            <MapPin className="w-3 h-3 text-clay" />
            Routing / Storage
          </div>
          <div className="text-lg font-bold text-clay mt-0.5 truncate">{stage.distance}</div>
          <div className="text-xs text-hush">{stage.lock}</div>
        </div>
      </div>

      <div className="flex items-center justify-between pt-1 gap-3">
        <span className="text-xs text-linen truncate">{stage.status}</span>
        <button
          type="button"
          onClick={advanceStage}
          className="min-h-[40px] px-3.5 py-2 rounded-md bg-raised2 hover:bg-clay text-sand hover:text-canvas border border-mocha/45 text-xs font-bold transition-colors shrink-0"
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
    <div className="w-full max-w-md p-6 rounded-2xl bg-raised border border-mocha/45 shadow-2xl space-y-4 text-left font-mono">
      <div className="flex items-center justify-between pb-3 border-b border-mocha/20">
        <div className="flex items-center gap-2">
          <Sliders className="w-4 h-4 text-clay" />
          <span className="text-sm uppercase font-bold text-cream">FYI_Live_Predictor</span>
        </div>
        <span className="text-xs text-sand font-semibold">Model Behavior Preview</span>
      </div>

      {/* Sliders */}
      <div className="space-y-3.5 text-xs">
        <div>
          <div className="flex justify-between mb-1">
            <span className="text-linen">Task Difficulty</span>
            <span className="text-sand font-bold">{difficulty} / 10</span>
          </div>
          <input
            type="range"
            min={1}
            max={10}
            value={difficulty}
            onChange={(e) => setDifficulty(Number(e.target.value))}
            aria-label="Task Difficulty"
            className="w-full accent-clay cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between mb-1">
            <span className="text-linen">Current Subject GPA</span>
            <span className="text-sand font-bold">{currentGpa.toFixed(1)}</span>
          </div>
          <input
            type="range"
            min={2.0}
            max={4.0}
            step={0.1}
            value={currentGpa}
            onChange={(e) => setCurrentGpa(Number(e.target.value))}
            aria-label="Current Subject GPA"
            className="w-full accent-clay cursor-pointer"
          />
        </div>

        <button
          type="button"
          onClick={() => setTerrorProf((v) => !v)}
          className={`w-full flex items-center justify-between px-3.5 py-2 rounded-lg border text-xs transition-all ${
            terrorProf
              ? 'bg-clay/20 border-clay text-cream'
              : 'bg-surface border-white/10 text-linen hover:border-mocha/50'
          }`}
        >
          <span>Strict Grader (&ldquo;Terror Prof&rdquo;)</span>
          <span className={`font-bold ${terrorProf ? 'text-sand' : 'text-hush'}`}>
            {terrorProf ? 'ON (+3.2h / -0.25)' : 'OFF'}
          </span>
        </button>
      </div>

      {/* Live Forecast Output */}
      <div className="grid grid-cols-2 gap-3 pt-1">
        <div className="p-3.5 rounded-lg bg-surface border border-white/5">
          <div className="text-xs text-hush">Predicted Effort</div>
          <div className="text-2xl font-bold text-sand mt-0.5">{predictedHours} hrs</div>
          <div className="w-full h-1.5 rounded-full bg-raised2 mt-2 overflow-hidden">
            <div
              className="h-full bg-clay transition-all duration-300"
              style={{ width: `${effortPct}%` }}
            />
          </div>
        </div>
        <div className="p-3.5 rounded-lg bg-surface border border-white/5">
          <div className="text-xs text-hush">Forecast Grade</div>
          <div className="text-2xl font-bold text-sage mt-0.5">{clampedGpa.toFixed(1)} GPA</div>
          <div className="text-xs text-hush mt-1">Python RF: R²=0.68 · MAE 0.3</div>
        </div>
      </div>
      <p className="text-xs text-hush">
        Simplified browser approximation of the 5-Fold CV Scikit-Learn model.
      </p>
    </div>
  );
};

/* ============================================================================
 * 3. VGC DECISION LAB: Interactive Simultaneous-Move Nash Payoff Heatmap
 * ============================================================================ */
type Playstyle = 'Nash' | 'Aggressive' | 'Safe';

const P1_ACTIONS = ['Fake Out + Tailwind', 'Tera Blast + Protect', 'Parting Shot + Setup'];
const P1_SHORT = ['Fake Out', 'Tera Blast', 'Parting'];
const P2_ACTIONS = ['Double Protect', 'Hyper Off. Spread', 'Switch + Redirect'];
const P2_SHORT = ['Dbl Protect', 'Hyper Spread', 'Switch/Redir'];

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
  const strategyEv = PAYOFF_MATRIX.reduce(
    (sum, row, ri) => sum + (probs[ri] / 100) * row[c],
    0
  );

  const cellColor = (val: number) => {
    if (val >= 0.7) return 'bg-sage/25 border-sage/50 text-cream';
    if (val >= 0.5) return 'bg-clay/25 border-clay/55 text-cream';
    return 'bg-rose/20 border-rose/45 text-parchment';
  };

  return (
    <div className="w-full max-w-md p-6 rounded-2xl bg-raised border border-mocha/45 shadow-2xl space-y-4 text-left font-mono">
      <div className="flex items-center justify-between pb-3 border-b border-mocha/20">
        <div className="flex items-center gap-2">
          <Swords className="w-4 h-4 text-clay" />
          <span className="text-sm uppercase font-bold text-cream">Nash_LP_Matrix</span>
        </div>
        <a
          href="https://vgc-decision-lab.onrender.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-sage hover:text-cream underline underline-offset-4 font-semibold"
        >
          ● Live on Render
        </a>
      </div>

      {/* Opponent Playstyle Toggle */}
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs uppercase tracking-wider text-hush">Opp Profile:</span>
        <div className="flex gap-1.5">
          {(['Nash', 'Aggressive', 'Safe'] as Playstyle[]).map((style) => (
            <button
              key={style}
              type="button"
              onClick={() => setPlaystyle(style)}
              className={`min-h-[38px] px-3 py-1.5 rounded text-xs font-bold transition-colors ${
                playstyle === style
                  ? 'bg-clay text-canvas'
                  : 'bg-surface text-linen border border-white/10 hover:border-clay/50'
              }`}
            >
              {style}
            </button>
          ))}
        </div>
      </div>

      {/* 3x3 Interactive Payoff Heatmap */}
      <div className="space-y-1.5">
        <div className="grid grid-cols-4 gap-1.5 text-xs text-hush text-center items-end">
          <div className="text-left">P1 \ P2</div>
          {P2_ACTIONS.map((a, ci) => (
            <div key={a} className="leading-tight" title={a}>
              {P2_SHORT[ci]}
            </div>
          ))}
        </div>
        {P1_ACTIONS.map((rowName, ri) => (
          <div key={rowName} className="grid grid-cols-4 gap-1.5 items-center">
            <div className="text-xs text-sand leading-tight pr-1" title={rowName}>
              <span className="font-bold text-cream block">{probs[ri]}%</span>
              <span className="truncate block">{P1_SHORT[ri]}</span>
            </div>
            {PAYOFF_MATRIX[ri].map((val, ci) => {
              const active = r === ri && c === ci;
              return (
                <button
                  key={ci}
                  type="button"
                  onClick={() => setSelectedCell([ri, ci])}
                  className={`min-h-[42px] py-2.5 rounded border text-xs font-bold transition-all ${cellColor(val)} ${
                    active ? 'ring-2 ring-cream scale-105' : 'opacity-85 hover:opacity-100'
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
      <div className="p-3 rounded-lg bg-surface border border-white/5 text-xs space-y-1.5">
        <div className="flex flex-wrap justify-between gap-2">
          <span className="text-linen">Joint Turn EV: <strong className="text-sage">{Math.round(ev * 100)}%</strong></span>
          <span className="text-linen">{playstyle} Mix EV: <strong className="text-sand">{Math.round(strategyEv * 100)}%</strong></span>
        </div>
        <div className="text-cream truncate">
          P1: <span className="text-sand">{P1_ACTIONS[r]}</span>
        </div>
        <div className="text-cream truncate">
          P2: <span className="text-clay">{P2_ACTIONS[c]}</span>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-hush">
        <span>NNUE Val Acc: <strong className="text-sand">89.7%</strong></span>
        <span>6v6 Preview: <strong className="text-clay">&lt;200ms</strong></span>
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
    const target = machines.find((m) => m.id === id);
    if (!target) return;

    let nextStatus = target.status;
    let nextToast = '';

    if (role === 'Admin') {
      nextStatus = target.status === 'Available' ? 'In Use' : 'Available';
      nextToast = `Admin toggled ${target.name} → ${nextStatus}`;
    } else if (target.status === 'Available') {
      nextStatus = 'Reserved';
      nextToast = `Reserved ${target.name} • Python email dispatched`;
    } else if (target.status === 'Reserved') {
      nextStatus = 'Available';
      nextToast = `Cancelled reservation for ${target.name}`;
    } else {
      nextToast = `${target.name} currently in use — queued`;
    }

    if (nextStatus !== target.status) {
      setMachines((prev) =>
        prev.map((m) => (m.id === id ? { ...m, status: nextStatus } : m))
      );
    }
    setToast(nextToast);
  };

  return (
    <div className="w-full max-w-md p-6 rounded-2xl bg-raised border border-mocha/45 shadow-2xl space-y-4 text-left font-mono">
      <div className="flex items-center justify-between pb-3 border-b border-mocha/20">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-sage" />
          <span className="text-sm uppercase font-bold text-cream">FabLab_Ecosystem</span>
        </div>
        <a
          href="https://fab-lab-attendance-management-syste.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-sage hover:text-cream underline underline-offset-4 font-semibold"
        >
          ● Live on Vercel
        </a>
      </div>

      {/* Role Portal Switcher */}
      <div>
        <div className="text-xs uppercase tracking-wider text-hush mb-2 flex items-center gap-1.5">
          <Users className="w-3.5 h-3.5 text-clay" />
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
                  ? 'bg-clay text-canvas border-sand'
                  : 'bg-surface text-sand border-white/10 hover:border-clay/50'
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
            className="w-full p-3 rounded-lg bg-surface hover:bg-surface border border-white/5 hover:border-clay/40 flex items-center justify-between text-xs transition-all"
          >
            <span className="text-cream font-medium truncate pr-2">{m.name}</span>
            <span
              className={`px-2 py-0.5 rounded text-xs font-bold shrink-0 ${
                m.status === 'Available'
                  ? 'bg-sage/15 text-sage'
                  : m.status === 'Reserved'
                    ? 'bg-clay/20 text-sand'
                    : 'bg-mocha/25 text-linen'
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
      <div className="flex items-center justify-between gap-2 text-xs text-sand bg-surface px-3 py-2 rounded border border-mocha/25 min-h-[34px]">
        <span className="flex items-center gap-1.5 truncate">
          <MailCheck className="w-3.5 h-3.5 text-sage shrink-0" />
          <span className="truncate">{toast || `Click a machine as ${role} to test queue sync`}</span>
        </span>
        <button
          type="button"
          onClick={() => {
            setMachines(INITIAL_MACHINES);
            setToast(null);
          }}
          aria-label="Reset machines"
          className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-md hover:bg-raised text-hush hover:text-cream shrink-0 transition-colors"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};

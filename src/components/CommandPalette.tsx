import React, { useEffect, useState, useRef } from 'react';
import {
  Search,
  Terminal,
  ExternalLink,
  Mail,
  FileDown,
  ArrowRight,
  Check,
  X,
  Sparkles,
  BookOpen,
  Code2,
  User,
  Cpu,
} from 'lucide-react';

interface CommandItem {
  id: string;
  label: string;
  group: 'Navigate' | 'Live Apps' | 'Actions';
  hint: string;
  icon: React.ReactNode;
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onCopyEmail: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ open, onClose, onCopyEmail }) => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [terminalReply, setTerminalReply] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const jumpTo = (id: string) => {
    onClose();
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const items: CommandItem[] = [
    {
      id: 'nav-work',
      label: 'Jump to I. Featured Work & Spotlights',
      group: 'Navigate',
      hint: '#work',
      icon: <Sparkles className="w-4 h-4 text-clay" />,
      run: () => jumpTo('work'),
    },
    {
      id: 'nav-research',
      label: 'Jump to II. AILRIC 2026 Research & Lab',
      group: 'Navigate',
      hint: '#research',
      icon: <BookOpen className="w-4 h-4 text-clay" />,
      run: () => jumpTo('research'),
    },
    {
      id: 'nav-demo',
      label: 'Jump to PinoyBot Live Sandbox',
      group: 'Navigate',
      hint: '#demo',
      icon: <Terminal className="w-4 h-4 text-clay" />,
      run: () => jumpTo('demo'),
    },
    {
      id: 'nav-about',
      label: 'Jump to III. About & Profile',
      group: 'Navigate',
      hint: '#about',
      icon: <User className="w-4 h-4 text-clay" />,
      run: () => jumpTo('about'),
    },
    {
      id: 'nav-arsenal',
      label: 'Jump to IV. Technical Arsenal',
      group: 'Navigate',
      hint: '#arsenal',
      icon: <Code2 className="w-4 h-4 text-clay" />,
      run: () => jumpTo('arsenal'),
    },
    {
      id: 'nav-contact',
      label: 'Jump to V. Contact & Transmissions',
      group: 'Navigate',
      hint: '#contact',
      icon: <Mail className="w-4 h-4 text-clay" />,
      run: () => jumpTo('contact'),
    },
    {
      id: 'app-vgc',
      label: 'Launch VGC Decision Lab (Live)',
      group: 'Live Apps',
      hint: 'Render',
      icon: <Cpu className="w-4 h-4 text-sage" />,
      run: () => {
        window.open('https://vgc-decision-lab.onrender.com/', '_blank');
        onClose();
      },
    },
    {
      id: 'app-fablab',
      label: 'Launch FabLab Attendance System (Live)',
      group: 'Live Apps',
      hint: 'Vercel',
      icon: <ExternalLink className="w-4 h-4 text-sage" />,
      run: () => {
        window.open('https://fab-lab-attendance-management-syste.vercel.app/', '_blank');
        onClose();
      },
    },
    {
      id: 'app-manong',
      label: 'Open Manong-Aide Platform',
      group: 'Live Apps',
      hint: 'manongph.com',
      icon: <ExternalLink className="w-4 h-4 text-sage" />,
      run: () => {
        window.open('https://www.manongph.com', '_blank');
        onClose();
      },
    },
    {
      id: 'act-email',
      label: 'Copy Email (mtd28123@gmail.com)',
      group: 'Actions',
      hint: 'Clipboard',
      icon: <Mail className="w-4 h-4 text-sand" />,
      run: () => {
        onCopyEmail();
        setTerminalReply('✓ Copied mtd28123@gmail.com to clipboard.');
      },
    },
    {
      id: 'act-resume',
      label: 'Open Resume (Google Drive PDF)',
      group: 'Actions',
      hint: 'PDF',
      icon: <FileDown className="w-4 h-4 text-sand" />,
      run: () => {
        window.open(
          'https://drive.google.com/file/d/1zFwlgeaDxsgYstWLG66KwTGHv3hR-Bcm/view?usp=sharing',
          '_blank'
        );
        onClose();
      },
    },
  ];

  const q = query.trim().toLowerCase();

  // Fun terminal easter egg responses
  const checkEasterEgg = (cmd: string): string | null => {
    if (cmd === 'whoami') {
      return 'Karl Matthew T. Divinagracia — BSCS Software Technology @ DLSU Manila (3.82 GWA, First Dean’s Lister). Lead Author at AILRIC 2026.';
    }
    if (cmd === 'honors' || cmd === 'gpa' || cmd === 'gwa') {
      return 'DLSU Manila: 3.82 GWA (First Dean’s Lister) · DLSZ STEM: 96.4 GWA (With High Honors, Top 3 STEM Capstone).';
    }
    if (cmd === 'stack') {
      return 'TypeScript · React · Capacitor · Supabase/PostgreSQL RLS · Python · FastAPI · Scikit-learn · PyTorch · Pure-TS NNUE/MCTS.';
    }
    if (cmd === 'email' || cmd === 'contact') {
      onCopyEmail();
      return 'mtd28123@gmail.com (copied!) · github.com/lraaak · linkedin.com/in/karl-divinagracia';
    }
    return null;
  };

  const filtered = q
    ? items.filter(
        (item) =>
          item.label.toLowerCase().includes(q) ||
          item.group.toLowerCase().includes(q) ||
          item.hint.toLowerCase().includes(q)
      )
    : items;

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      setTerminalReply(null);
      if (!window.matchMedia('(pointer: coarse)').matches) {
        setTimeout(() => inputRef.current?.focus(), 20);
      }
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const egg = checkEasterEgg(q);
        if (egg) {
          setTerminalReply(egg);
          return;
        }
        if (filtered[activeIndex]) {
          filtered[activeIndex].run();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, filtered, activeIndex, q, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[14vh] px-4 bg-deep/80 backdrop-blur-md animate-in fade-in duration-150"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Interactive Command Palette"
    >
      <div
        className="w-full max-w-xl rounded-2xl border border-clay/40 bg-surface shadow-2xl overflow-hidden text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-mocha/25">
          <Search className="w-5 h-5 text-clay shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setTerminalReply(null);
            }}
            placeholder="Jump to section, launch app, or try: whoami, stack, honors..."
            className="flex-1 bg-transparent text-base font-mono text-cream placeholder-hush focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg hover:bg-raised2 text-linen hover:text-cream"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Terminal Easter Egg Output */}
        {terminalReply && (
          <div className="px-5 py-3.5 bg-raised border-b border-mocha/25 font-mono text-xs sm:text-sm text-sage flex items-start gap-2">
            <Check className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{terminalReply}</span>
          </div>
        )}

        {/* Command List */}
        <div className="max-h-[52vh] overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center font-mono text-sm text-hush">
              No matching command. Press <kbd className="px-1.5 py-0.5 rounded bg-raised2 text-sand">Enter</kbd> to run{' '}
              <code className="text-sand">whoami</code>, <code className="text-sand">stack</code>, or{' '}
              <code className="text-sand">honors</code>.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={item.run}
                  className={`w-full flex items-center justify-between gap-3 px-3.5 py-3 rounded-xl font-mono text-xs sm:text-sm transition-colors ${
                    active
                      ? 'bg-clay/20 text-cream border border-clay/40'
                      : 'text-linen border border-transparent hover:bg-raised'
                  }`}
                >
                  <span className="flex items-center gap-3 truncate">
                    {item.icon}
                    <span className="truncate">{item.label}</span>
                  </span>
                  <span className="flex items-center gap-2 text-xs text-sand shrink-0">
                    <span>{item.hint}</span>
                    <ArrowRight className={`w-3.5 h-3.5 transition-transform ${active ? 'translate-x-0.5 text-cream' : 'opacity-40'}`} />
                  </span>
                </button>
              );
            })
          )}
        </div>

        {/* Footer Hints */}
        <div className="px-5 py-3 border-t border-mocha/20 bg-canvas flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-hush">
          <div className="flex items-center gap-3">
            <span>↑↓ Navigate</span>
            <span>↵ Run</span>
            <span>ESC Close</span>
          </div>
          <span>Try typing: <strong className="text-sand">whoami</strong> · <strong className="text-sand">stack</strong></span>
        </div>
      </div>
    </div>
  );
};

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import PathDrawingPortfolioHero from './components/ui/path-drawing-portfolio-hero';
import { AnimatedFeatureSpotlight } from './components/ui/feature-spotlight';
import {
  ManongAideWidget,
  FYIPredictorWidget,
  VgcNashWidget,
  FabLabWidget,
} from './components/InteractiveWidgets';
import { CommandPalette } from './components/CommandPalette';
import { PinoyBotDemo } from './components/PinoyBotDemo';
import { GithubIcon, LinkedinIcon } from './components/Icons';
import {
  Mail,
  Phone,
  FileDown,
  ExternalLink,
  Award,
  BookOpen,
  Code2,
  Cpu,
  Layers,
  Sparkles,
  ChevronRight,
  Database,
  Compass,
  Flame,
  MapPin,
  GraduationCap,
  Smartphone,
  Command,
  Copy,
  Check,
  X,
  Menu,
} from 'lucide-react';

// Register GSAP plugins
gsap.registerPlugin(useGSAP, ScrollTrigger);

interface SkillProjectMatch {
  name: string;
  targetId: string;
  url?: string;
}

const SKILL_PROJECT_MAP: Record<string, SkillProjectMatch[]> = {
  TypeScript: [
    { name: 'Manong-Aide (iOS/Android/PWA)', targetId: 'spotlight-manong' },
    { name: 'VGC Decision Lab (20.6K LOC)', targetId: 'spotlight-vgc' },
    { name: 'FabLab Management System', targetId: 'spotlight-fablab' },
  ],
  Python: [
    { name: 'PinoyBot NLP (AILRIC 2026)', targetId: 'research' },
    { name: 'FYI Academic Predictor', targetId: 'spotlight-fyi' },
    { name: 'FabLab Email Microservices', targetId: 'spotlight-fablab' },
  ],
  React: [
    { name: 'Manong-Aide (React 19)', targetId: 'spotlight-manong' },
    { name: 'VGC Decision Lab Visualizer', targetId: 'spotlight-vgc' },
    { name: 'FYI Dashboard & FabLab', targetId: 'spotlight-fyi' },
  ],
  'Capacitor (iOS/Android)': [
    { name: 'Manong-Aide (Camera, GPS, Notifications)', targetId: 'spotlight-manong' },
  ],
  'Supabase & Realtime': [
    { name: 'Manong-Aide (Auth, Realtime Chat, Private Storage)', targetId: 'spotlight-manong' },
  ],
  'PostgreSQL & PL/pgSQL': [
    { name: 'Manong-Aide (14-digit Migrations & Triggers)', targetId: 'spotlight-manong' },
  ],
  'Row-Level Security (RLS)': [
    { name: 'Manong-Aide (Private GPS & Support Ticket RLS)', targetId: 'spotlight-manong' },
  ],
  'Scikit-learn': [
    { name: 'PinoyBot NLP Classifier (42K+ Tokens)', targetId: 'demo' },
    { name: 'FYI Workload & Grade Predictor', targetId: 'spotlight-fyi' },
  ],
  FastAPI: [{ name: 'FYI Academic Predictor Backend', targetId: 'spotlight-fyi' }],
  'Playwright E2E': [{ name: 'FabLab Attendance System QA', targetId: 'spotlight-fablab' }],
  Jest: [{ name: 'Manong-Aide Unit Test Suite', targetId: 'spotlight-manong' }],
  'Robot Framework': [{ name: 'Manong-Aide Pabot Smoke & E2E Tests', targetId: 'spotlight-manong' }],
  MySQL: [
    { name: 'FYI Student Dashboard', targetId: 'spotlight-fyi' },
    { name: 'HikerApp Relational DBMS', targetId: 'work' },
  ],
  Java: [{ name: 'HikerApp Database Management System', targetId: 'work' }],
  Kotlin: [{ name: 'Kotlin Data Pipeline & Telemetry ETL', targetId: 'work' }],
  'Tailwind CSS': [
    { name: 'Manong-Aide, FabLab, FYI & VGC Lab', targetId: 'work' },
  ],
  'GSAP & ScrollTrigger': [{ name: 'This Interactive Portfolio', targetId: 'index' }],
};

export default function App() {
  const mainContainerRef = useRef<HTMLDivElement>(null);
  const cursorGlowRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const [paletteOpen, setPaletteOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('work');
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);
  const [portraitTilt, setPortraitTilt] = useState({ rx: 0, ry: 0 });
  const copyTimerRef = useRef<number | null>(null);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('mtd28123@gmail.com');
      setEmailCopied(true);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setEmailCopied(false), 2200);
    } catch {
      window.location.href = 'mailto:mtd28123@gmail.com';
    }
  };

  // Global Cmd+K / Ctrl+K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // GSAP animations with proper React scoping, quickTo() cursor light, & ScrollTrigger progress
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const sections = gsap.utils.toArray<HTMLElement>('.gsap-section');

      // 1. Active section tracking in navbar (always on — conveys location, not motion)
      sections.forEach((sec) => {
        if (sec.id) {
          ScrollTrigger.create({
            trigger: sec,
            start: 'top 45%',
            end: 'bottom 45%',
            onEnter: () => setActiveSection(sec.id),
            onEnterBack: () => setActiveSection(sec.id),
          });
        }
      });

      // 2. Top scroll reading progress bar (GPU scaleX only — always on)
      if (progressBarRef.current) {
        gsap.fromTo(
          progressBarRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: mainContainerRef.current,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.15,
            },
          }
        );
      }

      // 3. Calm play-once scroll reveals (skipped when user enables Reduce Motion)
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.index-item', {
          opacity: 0,
          y: 10,
          duration: 0.5,
          stagger: 0.05,
          ease: 'power3.out',
          delay: 0.25,
          clearProps: 'transform,opacity',
        });

        sections.forEach((sec) => {
          const targets = sec.querySelectorAll('.gsap-fade-up');
          if (!targets.length) return;
          gsap.from(targets, {
            scrollTrigger: {
              trigger: sec,
              start: 'top 86%',
              toggleActions: 'play none none none',
            },
            opacity: 0,
            y: 18,
            duration: 0.6,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          });
        });

        ScrollTrigger.batch('.gsap-spotlight', {
          start: 'top 86%',
          once: true,
          onEnter: (batch) => {
            gsap.from(batch, {
              opacity: 0,
              y: 22,
              duration: 0.65,
              stagger: 0.12,
              ease: 'power3.out',
              overwrite: true,
              clearProps: 'transform,opacity',
            });
          },
        });
      });

      // 4. Tactile 60fps cursor ambient glow using gsap.quickTo (desktop / no reduced motion)
      mm.add('(pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
        const glow = cursorGlowRef.current;
        if (!glow) return;
        const xTo = gsap.quickTo(glow, 'x', { duration: 0.45, ease: 'power3.out' });
        const yTo = gsap.quickTo(glow, 'y', { duration: 0.45, ease: 'power3.out' });

        const onPointerMove = (e: MouseEvent) => {
          xTo(e.clientX);
          yTo(e.clientY);
        };
        window.addEventListener('mousemove', onPointerMove, { passive: true });
        return () => window.removeEventListener('mousemove', onPointerMove);
      });
    },
    { scope: mainContainerRef }
  );

  const handlePortraitMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setPortraitTilt({ rx: -py * 8, ry: px * 8 });
  };

  const additionalProjects = [
    {
      id: 'hiker-app',
      num: '05',
      title: 'HikerApp Database Management System',
      subtitle: 'Relational Platform for Hikers & Mountain Guides',
      description:
        'Full relational database management system in Java & MySQL with itinerary indexing, guide verification, and structured SQL transaction management.',
      tags: ['Java', 'MySQL', 'Relational DBMS', 'JDBC'],
      github: 'https://github.com/lraaak/hikerApp',
    },
    {
      id: 'data-pipeline',
      num: '06',
      title: 'Kotlin Data Pipeline & Telemetry Ingestion',
      subtitle: 'High-Performance ETL Processing',
      description:
        'Automated ETL pipelines in Kotlin and Python processing sports telemetry and analytical datasets from REST APIs.',
      tags: ['Kotlin', 'Python', 'ETL Pipelines', 'REST APIs'],
      github: 'https://github.com/lraaak/MCO2-Data-Pipeline---Kotlin',
    },
  ];

  const navLinks = [
    { id: 'work', label: 'I. Work' },
    { id: 'research', label: 'II. Research' },
    { id: 'about', label: 'III. About' },
    { id: 'arsenal', label: 'IV. Arsenal' },
    { id: 'contact', label: 'V. Contact' },
  ];

  return (
    <div
      ref={mainContainerRef}
      className="relative min-h-screen bg-canvas text-cream selection:bg-clay selection:text-canvas bg-grain"
    >
      {/* Interactive Command Palette (Cmd+K / Ctrl+K) */}
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onCopyEmail={copyEmail}
      />

      {/* GSAP quickTo() Tactile Cursor Ambient Glow */}
      <div
        ref={cursorGlowRef}
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-10 hidden md:block w-[460px] h-[460px] -ml-[230px] -mt-[230px] rounded-full opacity-60 will-change-transform"
        style={{
          background:
            'radial-gradient(circle, rgb(var(--c-sand) / 0.06) 0%, rgb(var(--c-mocha) / 0.02) 42%, transparent 72%)',
        }}
      />

      {/* Warm sand ambient glow */}
      <div className="fixed inset-0 pointer-events-none editorial-glow z-0" />

      {/* Top Header / Monograph with Live Scroll Progress */}
      <header className="sticky top-0 z-30 border-b border-mocha/20 bg-canvas/85 backdrop-blur-md">
        <div
          ref={progressBarRef}
          aria-hidden
          className="h-[2px] w-full origin-left bg-gradient-to-r from-mocha via-sand to-cream will-change-transform"
        />

        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 md:px-12">
          <a href="#" className="group flex items-center gap-2.5 sm:gap-3">
            <img
              src="./karl.jpg"
              alt="Karl Divinagracia"
              className="w-9 h-9 rounded-full object-cover object-top border border-clay/55 shadow-sm transition-transform group-hover:scale-105"
            />
            <span className="font-serif text-2xl font-bold tracking-widest text-sand group-hover:text-cream transition-colors">
              KD
            </span>
            <span className="hidden sm:inline font-mono text-xs sm:text-sm uppercase tracking-[0.22em] text-linen">
              Karl Divinagracia
            </span>
          </a>

          <nav aria-label="Primary" className="hidden lg:flex items-center gap-7 font-mono text-xs sm:text-sm uppercase tracking-[0.16em]">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`relative py-1 transition-colors ${
                    isActive
                      ? 'text-cream font-bold'
                      : 'text-linen hover:text-sand'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-sand rounded-full" />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            {/* Desktop Command Palette trigger */}
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="hidden lg:inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 rounded-full border border-mocha/45 bg-surface hover:border-clay text-sand hover:text-cream text-xs font-mono transition-colors"
              title="Open Quick Command Palette (⌘K)"
            >
              <Command className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Menu</span>
              <kbd className="px-1.5 py-0.5 rounded bg-raised text-xs text-clay">⌘K</kbd>
            </button>

            {/* Mobile / Tablet Navigation Drawer toggle */}
            <button
              type="button"
              onClick={() => setMobileNavOpen((prev) => !prev)}
              aria-expanded={mobileNavOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileNavOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-full border border-mocha/45 bg-surface hover:border-clay text-sand hover:text-cream text-xs font-mono uppercase tracking-wider transition-colors"
            >
              {mobileNavOpen ? (
                <X className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Menu className="w-4 h-4" aria-hidden="true" />
              )}
              <span>Menu</span>
            </button>

            <a
              href="https://drive.google.com/file/d/1zFwlgeaDxsgYstWLG66KwTGHv3hR-Bcm/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Resume PDF"
              className="group inline-flex items-center gap-1.5 sm:gap-2 min-h-[40px] px-3.5 sm:px-4 py-2 rounded-full border border-clay/45 bg-raised hover:bg-clay text-cream hover:text-canvas text-xs sm:text-sm font-mono tracking-wider transition-all duration-200 shadow-sm"
            >
              <FileDown className="w-4 h-4 text-clay group-hover:text-canvas transition-colors" aria-hidden="true" />
              <span>Resume</span>
            </a>
          </div>
        </div>

        {/* Mobile / Tablet Slide-Down Drawer */}
        {mobileNavOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile Navigation"
            className="lg:hidden border-t border-mocha/25 bg-surface/95 backdrop-blur-md px-5 py-4 space-y-1"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setMobileNavOpen(false)}
                  className={`flex items-center justify-between min-h-[44px] px-3 rounded-lg font-mono text-sm uppercase tracking-[0.16em] transition-colors ${
                    isActive
                      ? 'bg-raised text-cream font-bold'
                      : 'text-linen hover:bg-raised/60 hover:text-sand'
                  }`}
                >
                  <span>{link.label}</span>
                  <ChevronRight className="w-4 h-4 text-clay" aria-hidden="true" />
                </a>
              );
            })}
            <div className="pt-3 mt-2 border-t border-mocha/20 flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileNavOpen(false);
                  setPaletteOpen(true);
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-lg border border-mocha/40 bg-canvas text-sand hover:text-cream text-xs font-mono uppercase tracking-wider transition-colors"
              >
                <Command className="w-3.5 h-3.5 text-clay" aria-hidden="true" />
                <span>Quick Jump</span>
              </button>
            </div>
          </nav>
        )}
      </header>

      <main>
      {/* HERO SECTION — Calm Single-Viewport Editorial Display */}
      <section className="relative z-10 flex flex-col items-center justify-center pt-6 pb-12 sm:pt-8 sm:pb-14 px-6 text-center max-w-6xl mx-auto">
        {/* Animated Path Drawing Component (draws once and settles) */}
        <div className="w-full max-w-5xl mx-auto">
          <PathDrawingPortfolioHero
            brand="KARL DIVINAGRACIA"
            eyebrow="DE LA SALLE UNIVERSITY • MANILA"
            tagline="Software Engineer & Machine Learning Researcher"
            fromColor="#dfd3c5"
            toColor="#c4ad92"
            loop={false}
          />
        </div>

        {/* Eligibility & Recruiter Positioning Line */}
        <p className="mt-4 max-w-2xl font-mono text-xs sm:text-sm text-linen leading-relaxed">
          BSCS Software Technology &middot; DLSU (Expected 2028) &middot;{' '}
          <span className="text-sand font-semibold">3.82 GWA</span> &middot; Seeking{' '}
          <span className="text-cream font-semibold">SWE &amp; Data Science Internships</span>
        </p>

        {/* Primary & Secondary CTAs */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#work"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-clay hover:bg-sand text-canvas text-xs sm:text-sm font-mono uppercase tracking-wider font-bold transition-all active:scale-95 shadow-md shadow-clay/15"
          >
            <span>Explore Selected Work</span>
            <ChevronRight className="w-4 h-4" />
          </a>

          <a
            href="https://drive.google.com/file/d/1zFwlgeaDxsgYstWLG66KwTGHv3hR-Bcm/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-clay/45 bg-raised hover:border-sand text-cream text-xs sm:text-sm font-mono uppercase tracking-wider transition-colors"
          >
            <FileDown className="w-4 h-4 text-clay" />
            <span>View Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-3 rounded-full border border-mocha/40 bg-surface/85 hover:border-sand text-xs font-mono text-sand hover:text-cream transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-clay" aria-hidden="true" />
            <span>Quick Jump</span>
            <kbd className="hidden sm:inline-block px-1.5 py-0.5 rounded bg-raised2 text-cream">⌘K</kbd>
          </button>
        </div>

        {/* Compact Editorial Roman-Numeral Index & Colophon */}
        <div
          id="index"
          className="w-full max-w-4xl mx-auto mt-8 pt-5 border-t border-mocha/25 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-serif text-sm sm:text-base tracking-wide text-sand">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="index-item hover:text-cream transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2.5 text-clay shrink-0">
            <span className="font-mono text-xs uppercase tracking-[0.26em] font-semibold">v. MMXXVI</span>
            <span className="text-lg select-none text-sand" aria-hidden="true">☽</span>
          </div>
        </div>
      </section>

      {/* SECTION I: FEATURED WORK — Playable Interactive Spotlights */}
      <section
        id="work"
        className="gsap-section relative z-10 py-16 md:py-20 px-6 md:px-12 max-w-6xl mx-auto border-t border-mocha/20"
      >
        <div className="gsap-fade-up flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs sm:text-sm uppercase tracking-[0.3em] text-sand font-bold">
              01 / Selected Works &amp; Live Demos
            </span>
            <div className="w-16 h-px bg-mocha/30" />
          </div>
          <span className="font-mono text-xs sm:text-sm text-clay">
            ✦ Every telemetry widget below is interactive — try clicking &amp; dragging
          </span>
        </div>

        {/* Feature Spotlight 1: Manong-Aide */}
        <div id="spotlight-manong" className="gsap-spotlight mb-12 scroll-mt-28">
          <AnimatedFeatureSpotlight
            preheaderIcon={<Smartphone className="h-4 w-4 text-clay" />}
            preheaderText="Hybrid Mobile & PWA • Multi-Team Production App"
            heading={
              <>
                Manong-Aide — <em className="italic font-normal text-sand">On-Demand Condo Services</em>
              </>
            }
            description="Cross-platform service-provider app (iOS, Android & PWA) for Manong, an on-demand condominium marketplace built across a 4-team ecosystem. Engineered end-to-end booking lifecycles, adaptive background GPS tracking with OSRM road-distance sorting, Capacitor Camera billing uploads with magic-byte validation, and Supabase Realtime chat & support ticketing protected by strict PostgreSQL RLS."
            buttonText="Inspect GitHub Repo"
            buttonHref="https://github.com/PieIsSpy/Manong-Aide"
            secondaryButtonText="Visit manongph.com"
            secondaryButtonHref="https://www.manongph.com"
            renderVisual={<ManongAideWidget />}
          />
        </div>

        {/* Feature Spotlight 2: FYI Student Dashboard */}
        <div id="spotlight-fyi" className="gsap-spotlight mb-12 scroll-mt-28">
          <AnimatedFeatureSpotlight
            preheaderIcon={<Cpu className="h-4 w-4 text-clay" />}
            preheaderText="Full-Stack Machine Learning • DLSU Manila"
            heading={
              <>
                Predict Workload &amp; <em className="italic font-normal text-sand">Forecast Grades</em>
              </>
            }
            description="FYI is an intelligent academic dashboard built for CS students. Powered by Scikit-Learn Random Forest Regressors tuned with GridSearchCV (5-Fold CV), it forecasts completion hours (R² = 0.68) and grade outcomes (MAE = 0.3 GPA) through automated MySQL relational schemas and a snappy React interface."
            buttonText="Inspect FYI Repository"
            buttonHref="https://github.com/lraaak/fyi-student-dashboard"
            renderVisual={<FYIPredictorWidget />}
          />
        </div>

        {/* Feature Spotlight 3: VGC Decision Lab */}
        <div id="spotlight-vgc" className="gsap-spotlight mb-12 scroll-mt-28">
          <AnimatedFeatureSpotlight
            preheaderIcon={<Flame className="h-4 w-4 text-clay" />}
            preheaderText="Game-Theory Solver & AlphaZero RL • Pure TypeScript"
            heading={
              <>
                VGC Decision Lab — <em className="italic font-normal text-sand">Nash LP &amp; Entity-NNUE</em>
              </>
            }
            description="Simultaneous-move game-theory solver, AlphaZero PUCT-MCTS reinforcement learning engine, and interactive decision visualizer built in ~20,600 lines of pure TypeScript & React (zero Python/PyTorch dependencies). Solves 8×8 zero-sum Nash equilibria via Linear Programming, evaluates 90 6v6 Team Preview plans in <200ms, and runs a Stockfish-style Sparse Entity-NNUE trained on 602 high-Elo replays and 2,000+ MCTS self-play games."
            buttonText="Launch Live Lab"
            buttonHref="https://vgc-decision-lab.onrender.com/"
            secondaryButtonText="Inspect GitHub"
            secondaryButtonHref="https://github.com/lraaak/vgc-decision-lab"
            renderVisual={<VgcNashWidget />}
          />
        </div>

        {/* Feature Spotlight 4: FabLab Management System */}
        <div id="spotlight-fablab" className="gsap-spotlight mb-14 scroll-mt-28">
          <AnimatedFeatureSpotlight
            preheaderIcon={<Layers className="h-4 w-4 text-clay" />}
            preheaderText="Production Enterprise System • Animo Labs DLSU"
            heading={
              <>
                Role-Based Portals &amp; <em className="italic font-normal text-sand">Automated Dispatch</em>
              </>
            }
            description="Developed for DLSU Animo Labs, featuring segregated Maker, Client, and Administrator security roles. Automates digital machine reservation queues, tracks equipment operational status, dispatches automated Python email microservices synced with Google Apps Script, and validates reliability with Playwright E2E suites."
            buttonText="Launch Live App"
            buttonHref="https://fab-lab-attendance-management-syste.vercel.app/"
            renderVisual={<FabLabWidget />}
          />
        </div>

        {/* Additional Project Archive Grid */}
        <div className="pt-10 border-t border-mocha/25">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-cream">
              Additional Repository Archives
            </h3>
            <a
              href="https://github.com/lraaak"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-mono text-sand hover:text-cream font-semibold flex items-center gap-1 transition-colors"
            >
              <span>Explore all on GitHub</span>
              <ChevronRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {additionalProjects.map((proj) => (
              <div
                key={proj.id}
                className="p-7 rounded-xl border border-mocha/30 bg-surface/85 hover:border-clay/60 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between shadow-lg"
              >
                <div>
                  <div className="font-mono text-sm text-clay font-bold mb-2">{proj.num}</div>
                  <h4 className="font-serif text-xl font-bold text-cream mb-1.5 leading-snug">{proj.title}</h4>
                  <p className="font-mono text-xs sm:text-sm text-sand mb-3.5">{proj.subtitle}</p>
                  <p className="text-sm sm:text-base text-linen leading-relaxed font-sans mb-5">
                    {proj.description}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {proj.tags.map((t) => (
                      <span key={t} className="px-2.5 py-1 rounded text-xs font-mono bg-canvas text-linen border border-mocha/30">
                        {t}
                      </span>
                    ))}
                  </div>
                  {proj.github && (
                    <a
                      href={proj.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-mono text-sand hover:text-cream font-semibold transition-colors"
                    >
                      <GithubIcon className="w-4 h-4" />
                      <span>View Source</span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION II: PEER-REVIEWED RESEARCH & EMBEDDED PINOYBOT SANDBOX */}
      <section
        id="research"
        className="gsap-section relative z-10 py-20 md:py-24 px-6 md:px-12 max-w-6xl mx-auto border-t border-mocha/20"
      >
        <div className="gsap-fade-up flex items-center gap-4 mb-10">
          <span className="font-mono text-xs sm:text-sm uppercase tracking-[0.3em] text-sand font-bold">
            02 / Peer-Reviewed Research &amp; Live Lab
          </span>
          <div className="flex-1 h-px bg-mocha/30" />
        </div>

        <div className="gsap-fade-up p-8 md:p-12 rounded-2xl border border-mocha/35 bg-surface/95 backdrop-blur-md relative overflow-hidden shadow-2xl">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pb-8 border-b border-mocha/20">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-clay/15 border border-clay/35 text-parchment text-xs sm:text-sm font-mono uppercase tracking-wider font-semibold">
                <BookOpen className="w-4 h-4 text-clay" />
                <span>AILRIC 2026 Colloquium &bull; University of San Carlos, Cebu</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-cream tracking-tight leading-tight">
                Word-Level Language Identification in{' '}
                <em className="italic font-normal text-sand">Code-Switched Filipino-English</em> Documents
              </h2>
              <p className="font-mono text-xs sm:text-sm text-sand font-semibold">
                Lead Author &amp; Presenter &bull; AI, Language, and Robotics Industry Colloquium (Aug 2026)
              </p>
            </div>

            <div className="shrink-0 md:text-right">
              <span className="font-mono text-xs uppercase tracking-wider text-hush block">Evaluation Corpus</span>
              <span className="font-serif text-2xl font-bold text-sand">COHFIE (42K+ tokens)</span>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-10 text-base leading-relaxed text-parchment">
            <div className="space-y-3">
              <h3 className="font-serif text-xl font-bold text-cream flex items-center gap-2.5">
                <Sparkles className="w-5 h-5 text-clay" />
                The Core Problem
              </h3>
              <p>
                Informal discourse in the Philippines relies on dense, non-linear code-switching
                (intersentential, intrasentential, and intra-word hybrid morphology). Conventional linear
                classifiers (like Logistic Regression) sum up independent n-gram weights and systematically
                fail on hybrid loanwords such as <code className="text-parchment bg-raised px-1.5 py-0.5 rounded font-mono font-semibold">&ldquo;nag-coffee&rdquo;</code> or{' '}
                <code className="text-parchment bg-raised px-1.5 py-0.5 rounded font-mono font-semibold">&ldquo;maghaircut&rdquo;</code> because English character
                sub-clusters outweigh Tagalog prefix markers.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-serif text-xl font-bold text-cream flex items-center gap-2.5">
                <Cpu className="w-5 h-5 text-clay" />
                The Architectural Solution
              </h3>
              <p>
                We engineered an end-to-end token classification pipeline using Random Forest and SVM
                architectures. By prioritizing rule-based decision trees with sub-word character n-grams, Tagalog
                affix extraction (prefixes, infixes, suffixes, reduplication), and sequential context, the model
                learns hierarchical logic gates rather than naive linear sums, drastically reducing cross-language
                homograph errors.
              </p>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-mocha/20 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2.5 text-xs sm:text-sm font-mono">
              <span className="px-3 py-1.5 rounded bg-canvas border border-mocha/35 text-cream">
                Random Forest
              </span>
              <span className="px-3 py-1.5 rounded bg-canvas border border-mocha/35 text-cream">
                Support Vector Machine
              </span>
              <span className="px-3 py-1.5 rounded bg-canvas border border-mocha/35 text-cream">
                Sub-Word N-Grams
              </span>
              <span className="px-3 py-1.5 rounded bg-canvas border border-mocha/35 text-cream">
                Tagalog Affixes
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <a
                href="https://github.com/lraaak/pinoybot"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-mono text-linen hover:text-cream font-semibold transition-colors"
              >
                <GithubIcon className="w-4 h-4 text-clay" />
                <span>PinoyBot Repo</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-70" />
              </a>

              <a
                href="#demo"
                className="inline-flex items-center gap-1.5 text-sm font-mono text-sand hover:text-cream font-semibold transition-colors"
              >
                <span>Try Live Sandbox Below</span>
                <ChevronRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Embedded PinoyBot Live Playground */}
        <div id="demo" className="mt-12 pt-10 border-t border-mocha/20 scroll-mt-24">
          <div className="gsap-fade-up mb-8 space-y-3">
            <h3 className="font-serif text-3xl sm:text-4xl font-bold text-cream tracking-tight">
              Live Token Classification <em className="italic font-normal text-sand">Playground</em>
            </h3>
            <p className="text-base sm:text-lg font-sans text-linen max-w-3xl leading-relaxed">
              Test an interactive client-side preview of the PinoyBot language identification logic.
              Please note this browser sandbox is a simplified simulation for demonstration purposes and
              is not 100% accurate; the complete peer-reviewed machine learning model runs in Python with
              Random Forest cross-validated across 42,000+ COHFIE corpus tokens.
            </p>
          </div>

          <div className="gsap-fade-up">
            <PinoyBotDemo />
          </div>
        </div>
      </section>

      {/* SECTION III: ABOUT — Smoothly Integrated 3D Tilt Photo & Key Highlights */}
      <section
        id="about"
        className="gsap-section relative z-10 py-20 md:py-24 px-6 md:px-12 max-w-6xl mx-auto border-t border-mocha/20"
      >
        <div className="gsap-fade-up flex items-center gap-4 mb-10">
          <span className="font-mono text-xs sm:text-sm uppercase tracking-[0.3em] text-sand font-bold">
            03 / Profile
          </span>
          <div className="flex-1 h-px bg-mocha/30" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          {/* Left Column: 3D Tilt Framed Archival Photo + Quick Meta */}
          <div className="gsap-fade-up md:col-span-5 space-y-5">
            <div
              onMouseMove={handlePortraitMove}
              onMouseLeave={() => setPortraitTilt({ rx: 0, ry: 0 })}
              style={{
                transform: `perspective(900px) rotateX(${portraitTilt.rx}deg) rotateY(${portraitTilt.ry}deg)`,
                transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="relative group rounded-2xl overflow-hidden border border-mocha/45 hover:border-sand/70 bg-surface shadow-2xl will-change-transform"
            >
              <img
                src="./karl.jpg"
                alt="Karl Matthew T. Divinagracia"
                width={480}
                height={600}
                loading="lazy"
                className="w-full h-auto aspect-[4/5] object-cover object-top filter contrast-[1.03] brightness-[0.98] transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-canvas via-transparent to-transparent opacity-85" />

              <div className="absolute bottom-0 left-0 right-0 p-6 text-left">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-clay/20 border border-clay/45 text-parchment text-xs font-mono uppercase tracking-wider font-semibold mb-2.5 backdrop-blur-md">
                  <GraduationCap className="w-3.5 h-3.5" />
                  De La Salle University
                </span>
                <p className="font-serif text-xl sm:text-2xl font-bold text-cream leading-snug">
                  Karl Matthew T. Divinagracia
                </p>
                <p className="font-mono text-xs sm:text-sm text-sand flex items-center gap-1.5 mt-1">
                  <MapPin className="w-3.5 h-3.5" />
                  Manila, Philippines
                </p>
              </div>
            </div>

            {/* Coursework snippet card */}
            <div className="p-6 rounded-xl border border-mocha/30 bg-surface/90 backdrop-blur-sm space-y-2.5 shadow-xl text-left">
              <span className="font-mono text-xs uppercase tracking-widest text-sand font-bold block">
                Coursework Foundations
              </span>
              <p className="text-sm font-mono leading-relaxed text-linen">
                Algorithms &bull; Data Structures &bull; Machine Learning &bull; Database Systems &bull; Software
                Development &bull; Distributed Systems
              </p>
            </div>
          </div>

          {/* Right Column: Bio Narrative & Key Highlights */}
          <div className="gsap-fade-up md:col-span-7 space-y-7 text-left">
            <h2 className="font-serif text-4xl sm:text-5xl text-cream tracking-tight leading-[1.12] font-bold">
              Engineering <em className="italic font-normal text-sand">rigorous software</em>, scalable architectures, and{' '}
              <em className="italic font-normal text-sand">intelligent systems</em>.
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-parchment font-sans">
              I am a Computer Science undergraduate majoring in Software Technology at{' '}
              <strong className="text-cream font-semibold">De La Salle University - Manila</strong> (Expected 2028), where I maintain First Dean&apos;s Honors with a{' '}
              <strong className="text-sand font-mono font-bold">3.82 GWA</strong>.
            </p>
            <p className="text-base sm:text-lg leading-relaxed text-parchment font-sans">
              My work converges at the intersection of natural language processing, machine learning
              heuristics, and production-grade full-stack systems. Whether presenting peer-reviewed token
              classification research at national colloquiums, building full-scale mobile &amp; facility
              management platforms, or writing pure-TypeScript AlphaZero RL engines, I focus on clean software
              craftsmanship and empirical problem-solving.
            </p>

            {/* Key Highlights Grid */}
            <div className="p-7 rounded-xl border border-mocha/35 bg-surface/90 backdrop-blur-sm space-y-5 shadow-xl">
              <div className="flex items-center justify-between pb-3.5 border-b border-mocha/20">
                <span className="font-mono text-xs sm:text-sm uppercase tracking-widest text-sand font-bold">
                  Key Highlights
                </span>
                <Award className="w-5 h-5 text-clay" />
              </div>

              <div className="grid grid-cols-2 gap-6 text-left">
                <div>
                  <div className="font-serif text-3xl sm:text-4xl font-bold text-cream">3.82</div>
                  <div className="font-mono text-xs text-linen uppercase tracking-wider mt-1">
                    Cumulative GWA (DLSU)
                  </div>
                </div>

                <div>
                  <div className="font-serif text-3xl sm:text-4xl font-bold text-sand">1st</div>
                  <div className="font-mono text-xs text-linen uppercase tracking-wider mt-1">
                    Dean&apos;s Honor Lister
                  </div>
                </div>

                <div>
                  <div className="font-serif text-3xl sm:text-4xl font-bold text-cream">42,000+</div>
                  <div className="font-mono text-xs text-linen uppercase tracking-wider mt-1">
                    Tokens in Research Corpus
                  </div>
                </div>

                <div>
                  <div className="font-serif text-3xl sm:text-4xl font-bold text-sand">Top 3</div>
                  <div className="font-mono text-xs text-linen uppercase tracking-wider mt-1">
                    STEM Capstone (DLSZ)
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-clay hover:bg-sand text-canvas text-sm font-mono uppercase tracking-wider font-bold transition-all active:scale-95 shadow-md shadow-clay/15"
              >
                <span>Initiate Contact</span>
                <ChevronRight className="w-4 h-4" />
              </a>
              <a
                href="https://github.com/lraaak"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-mocha/45 bg-surface hover:border-clay text-sm font-mono text-cream transition-colors shadow-sm"
              >
                <GithubIcon className="w-4 h-4 text-clay" />
                <span>github.com/lraaak</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION IV: INTERACTIVE TECHNICAL ARSENAL (Click skills to cross-link projects) */}
      <section
        id="arsenal"
        className="gsap-section relative z-10 py-20 md:py-24 px-6 md:px-12 max-w-6xl mx-auto border-t border-mocha/20"
      >
        <div className="gsap-fade-up flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs sm:text-sm uppercase tracking-[0.3em] text-sand font-bold">
              04 / Technical Arsenal
            </span>
            <div className="w-16 h-px bg-mocha/30" />
          </div>
          <span className="font-mono text-xs sm:text-sm text-clay">
            Select any numbered skill to jump to the projects it powers
          </span>
        </div>

        <div className="gsap-fade-up grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: 'Languages',
              icon: <Code2 className="w-5 h-5" aria-hidden="true" />,
              skills: ['Python', 'TypeScript', 'JavaScript', 'Java', 'C', 'SQL', 'Kotlin'],
            },
            {
              title: 'Machine Learning & Data',
              icon: <Cpu className="w-5 h-5" aria-hidden="true" />,
              skills: [
                'Scikit-learn',
                'PyTorch',
                'Model Evaluation',
                'Feature Extraction',
                'Pandas',
                'NumPy',
                'K-Fold CV',
                'GridSearchCV',
              ],
            },
            {
              title: 'Web & Backend',
              icon: <Layers className="w-5 h-5" aria-hidden="true" />,
              skills: [
                'React',
                'Capacitor (iOS/Android)',
                'Supabase & Realtime',
                'GSAP & ScrollTrigger',
                'FastAPI',
                'Node.js',
                'Express.js',
                'Tailwind CSS',
                'RESTful APIs',
              ],
            },
            {
              title: 'Databases',
              icon: <Database className="w-5 h-5" aria-hidden="true" />,
              skills: ['MySQL', 'PostgreSQL & PL/pgSQL', 'Row-Level Security (RLS)', 'MongoDB'],
            },
            {
              title: 'Platforms & Testing',
              icon: <Compass className="w-5 h-5" aria-hidden="true" />,
              skills: [
                'Git / GitHub',
                'Jest',
                'Robot Framework',
                'Playwright E2E',
                'Postman',
                'Jupyter Notebook',
                'Vite',
              ],
            },
            {
              title: 'Methodologies',
              icon: <Sparkles className="w-5 h-5" aria-hidden="true" />,
              skills: [
                'Figma UI/UX',
                'Prototyping',
                'Usability Testing',
                'User Research',
                'Agile/Scrum',
                'Colloquium Presentations',
              ],
            },
          ].map((group) => {
            const activeSkillInGroup =
              selectedSkill && group.skills.includes(selectedSkill) ? selectedSkill : null;
            const groupMatches = activeSkillInGroup
              ? SKILL_PROJECT_MAP[activeSkillInGroup] || []
              : [];

            return (
              <div
                key={group.title}
                className="p-7 rounded-xl border border-mocha/30 bg-surface/90 hover:border-clay/50 transition-colors space-y-4 shadow-xl text-left flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-2.5 text-sand">
                    {group.icon}
                    <h3 className="font-mono text-sm uppercase tracking-widest font-bold">{group.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => {
                      const matches = SKILL_PROJECT_MAP[skill];
                      const isSelected = selectedSkill === skill;

                      if (!matches) {
                        return (
                          <span
                            key={skill}
                            className="px-3 py-1.5 rounded text-sm font-mono bg-canvas/70 border border-mocha/20 text-hush"
                          >
                            {skill}
                          </span>
                        );
                      }

                      return (
                        <button
                          key={skill}
                          type="button"
                          aria-expanded={isSelected}
                          onClick={() => setSelectedSkill(isSelected ? null : skill)}
                          className={`min-h-[38px] px-3 py-1.5 rounded text-sm font-mono border transition-all inline-flex items-center gap-1.5 ${
                            isSelected
                              ? 'bg-clay text-canvas border-sand font-bold'
                              : 'bg-canvas border-clay/45 text-cream hover:border-sand hover:bg-raised cursor-pointer'
                          }`}
                        >
                          <span>{skill}</span>
                          <span
                            className={`text-xs ${
                              isSelected ? 'text-canvas/80' : 'text-clay'
                            }`}
                          >
                            &middot; {matches.length}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Inline Project Matches (always visible inside the tapped card) */}
                {activeSkillInGroup && groupMatches.length > 0 && (
                  <div className="pt-4 mt-2 border-t border-mocha/25 space-y-2.5 animate-in fade-in duration-150">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs uppercase tracking-wider text-clay">
                        Shipped with <strong className="text-cream">{activeSkillInGroup}</strong>
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedSkill(null)}
                        aria-label="Close skill matches"
                        className="min-h-[32px] min-w-[32px] inline-flex items-center justify-center rounded hover:bg-raised2 text-hush hover:text-cream"
                      >
                        <X className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {groupMatches.map((m) => (
                        <button
                          key={m.name}
                          type="button"
                          onClick={() =>
                            document.getElementById(m.targetId)?.scrollIntoView({ behavior: 'smooth' })
                          }
                          className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-clay hover:bg-sand text-canvas font-mono text-xs font-bold transition-colors text-left"
                        >
                          <span>{m.name}</span>
                          <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION V: TRANSMISSIONS & CONTACT */}
      <section
        id="contact"
        className="gsap-section relative z-10 py-20 md:py-24 px-6 md:px-12 max-w-6xl mx-auto border-t border-mocha/20"
      >
        <div className="gsap-fade-up flex items-center gap-4 mb-10">
          <span className="font-mono text-xs sm:text-sm uppercase tracking-[0.3em] text-sand font-bold">
            05 / Transmissions
          </span>
          <div className="flex-1 h-px bg-mocha/30" />
        </div>

        <div className="gsap-fade-up p-10 md:p-14 rounded-2xl border border-mocha/40 bg-surface/95 text-center space-y-7 shadow-2xl">
          <div className="flex justify-center mb-2">
            <img
              src="./karl.jpg"
              alt="Karl Divinagracia"
              width={80}
              height={80}
              loading="lazy"
              className="w-20 h-20 rounded-full object-cover object-top border-2 border-clay shadow-lg"
            />
          </div>

          <span className="font-mono text-xs sm:text-sm uppercase tracking-[0.28em] text-sand font-bold block">
            Open For Collaborations, Engineering Roles &amp; Research Inquiries
          </span>

          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-cream tracking-tight leading-tight">
            Let&apos;s build <em className="italic font-normal text-sand">intelligent systems</em> together.
          </h2>

          <p className="text-base sm:text-lg text-linen max-w-2xl mx-auto font-sans leading-relaxed">
            Feel free to reach out directly via email, connect on LinkedIn, or inspect my open source
            laboratories on GitHub.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="mailto:mtd28123@gmail.com"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg bg-clay hover:bg-sand text-canvas font-mono text-sm uppercase tracking-wider font-bold transition-all active:scale-95 shadow-md shadow-clay/15"
            >
              <Mail className="w-4 h-4" />
              <span>mtd28123@gmail.com</span>
            </a>

            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border border-clay/45 bg-raised hover:border-sand text-cream font-mono text-sm uppercase tracking-wider transition-all active:scale-95"
            >
              {emailCopied ? (
                <>
                  <Check className="w-4 h-4 text-sage" />
                  <span className="text-sage">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-clay" />
                  <span>Copy Email</span>
                </>
              )}
            </button>

            <a
              href="https://drive.google.com/file/d/1zFwlgeaDxsgYstWLG66KwTGHv3hR-Bcm/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg border border-clay/50 bg-raised hover:border-sand text-cream font-mono text-sm uppercase tracking-wider transition-colors shadow-sm"
            >
              <FileDown className="w-4 h-4 text-clay" aria-hidden="true" />
              <span>View Resume</span>
            </a>
          </div>

          <div className="pt-8 flex flex-wrap items-center justify-center gap-8 font-mono text-sm text-linen">
            <a
              href="https://github.com/lraaak"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-sand transition-colors"
            >
              <GithubIcon className="w-4 h-4 text-clay" />
              <span>GitHub: @lraaak</span>
            </a>

            <a
              href="https://www.linkedin.com/in/karl-divinagracia"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-sand transition-colors"
            >
              <LinkedinIcon className="w-4 h-4 text-clay" />
              <span>LinkedIn: karl-divinagracia</span>
            </a>

            <a
              href="tel:+639628139088"
              className="flex items-center gap-2 hover:text-sand transition-colors"
            >
              <Phone className="w-4 h-4 text-clay" aria-hidden="true" />
              <span>+63 962 813 9088</span>
            </a>
          </div>
        </div>
      </section>
      </main>

      {/* FOOTER */}
      <footer className="relative z-10 py-14 px-6 border-t border-mocha/20 text-center text-sm font-mono text-sand space-y-3">
        <div className="text-2xl select-none text-sand">☽</div>
        <p className="tracking-[0.25em] uppercase font-semibold">
          Karl Matthew T. Divinagracia &bull; v. MMXXVI
        </p>
        <p className="text-xs text-hush">
          De La Salle University &bull; Software Technology &bull; First Dean&apos;s Honor Roll
        </p>
      </footer>
    </div>
  );
}

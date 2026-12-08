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
  const [activeSection, setActiveSection] = useState<string>('about');
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);
  const [portraitTilt, setPortraitTilt] = useState({ rx: 0, ry: 0 });

  const copyEmail = () => {
    navigator.clipboard?.writeText('mtd28123@gmail.com');
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2200);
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

      // 1. Fade & slide in the table of contents items with smooth stagger
      gsap.from('.index-item', {
        opacity: 0,
        y: 18,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power3.out',
        delay: 0.4,
      });

      // 2. Scroll-triggered editorial reveals for major sections
      const sections = gsap.utils.toArray<HTMLElement>('.gsap-section');
      sections.forEach((sec) => {
        gsap.from(sec.querySelectorAll('.gsap-fade-up'), {
          scrollTrigger: {
            trigger: sec,
            start: 'top 84%',
            toggleActions: 'play none none reverse',
          },
          opacity: 0,
          y: 30,
          duration: 0.85,
          stagger: 0.12,
          ease: 'power2.out',
        });

        // Track active section in navbar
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

      // 3. Project spotlight cards stagger entrance
      ScrollTrigger.batch('.gsap-spotlight', {
        start: 'top 84%',
        onEnter: (batch) => {
          gsap.from(batch, {
            opacity: 0,
            y: 36,
            duration: 0.8,
            stagger: 0.16,
            ease: 'power2.out',
            overwrite: true,
          });
        },
      });

      // 4. Top scroll reading progress bar (GPU scaleX only)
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

      // 5. Tactile 60fps cursor ambient glow using gsap.quickTo (desktop / no reduced motion)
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
      id: 'pinoybot-archive',
      num: '05',
      title: 'PinoyBot & PinoyBot-Cebu',
      subtitle: 'Code-Switched NLP Token Classifier (AILRIC 2026)',
      description:
        'Scikit-learn token classification pipeline for informal Filipino-English discourse. Evaluates sub-word n-grams and Tagalog affix rules over 42,000+ COHFIE tokens.',
      tags: ['Python', 'Jupyter', 'NLP', 'Scikit-Learn'],
      github: 'https://github.com/lraaak/pinoybot',
    },
    {
      id: 'hiker-app',
      num: '06',
      title: 'HikerApp Database Management System',
      subtitle: 'Relational Platform for Hikers & Mountain Guides',
      description:
        'Full relational database management system in Java & MySQL with itinerary indexing, guide verification, and structured SQL transaction management.',
      tags: ['Java', 'MySQL', 'Relational DBMS', 'JDBC'],
      github: 'https://github.com/lraaak/hikerApp',
    },
    {
      id: 'data-pipeline',
      num: '07',
      title: 'Kotlin Data Pipeline & Telemetry Ingestion',
      subtitle: 'High-Performance ETL Processing',
      description:
        'Automated ETL pipelines in Kotlin and Python processing sports telemetry and analytical datasets from REST APIs.',
      tags: ['Kotlin', 'Python', 'ETL Pipelines', 'REST APIs'],
      github: 'https://github.com/lraaak/MCO2-Data-Pipeline---Kotlin',
    },
  ];

  const navLinks = [
    { id: 'about', label: 'I. About' },
    { id: 'research', label: 'II. Research' },
    { id: 'work', label: 'III. Work' },
    { id: 'demo', label: 'IV. Sandbox' },
    { id: 'arsenal', label: 'V. Arsenal' },
    { id: 'contact', label: 'VI. Contact' },
  ];

  const skillMatches = selectedSkill ? SKILL_PROJECT_MAP[selectedSkill] || [] : [];

  return (
    <div
      ref={mainContainerRef}
      className="relative min-h-screen bg-[#0e0c0b] text-[#f7f2ec] selection:bg-[#BFAC95] selection:text-[#0e0c0b] bg-grain"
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
            'radial-gradient(circle, rgba(217, 198, 176, 0.085) 0%, rgba(140, 119, 100, 0.025) 42%, transparent 72%)',
        }}
      />

      {/* Warm sand ambient glow */}
      <div className="fixed inset-0 pointer-events-none editorial-glow z-0" />

      {/* Top Header / Monograph with Live Scroll Progress */}
      <header className="sticky top-0 z-30 border-b border-[#8C7764]/20 bg-[#0e0c0b]/85 backdrop-blur-md">
        <div
          ref={progressBarRef}
          aria-hidden
          className="h-[2px] w-full origin-left bg-gradient-to-r from-[#8C7764] via-[#D9C6B0] to-[#f7f2ec] will-change-transform"
        />

        <div className="flex items-center justify-between px-6 py-4 md:px-12">
          <a href="#" className="group flex items-center gap-3">
            <img
              src="./karl.jpg"
              alt="Karl Divinagracia"
              className="w-9 h-9 rounded-full object-cover object-top border border-[#BFAC95]/55 shadow-sm transition-transform group-hover:scale-105"
            />
            <span className="font-serif text-2xl font-bold tracking-widest text-[#D9C6B0] group-hover:text-[#f7f2ec] transition-colors">
              KD
            </span>
            <span className="hidden sm:inline font-mono text-xs sm:text-sm uppercase tracking-[0.22em] text-[#D9CEC5]/75">
              Karl Divinagracia
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-7 font-mono text-xs sm:text-sm uppercase tracking-[0.16em]">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`relative py-1 transition-colors ${
                    isActive
                      ? 'text-[#f7f2ec] font-bold'
                      : 'text-[#e2d7cc]/70 hover:text-[#D9C6B0]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#D9C6B0] rounded-full" />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-full border border-[#8C7764]/45 bg-[#151210] hover:border-[#BFAC95] text-[#D9C6B0] hover:text-[#f7f2ec] text-xs font-mono transition-colors"
              title="Open Quick Command Palette (⌘K)"
            >
              <Command className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Menu</span>
              <kbd className="px-1.5 py-0.5 rounded bg-[#241e1a] text-[10px] text-[#BFAC95]">⌘K</kbd>
            </button>

            <a
              href="https://drive.google.com/file/d/1zFwlgeaDxsgYstWLG66KwTGHv3hR-Bcm/view?usp=sharing"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#BFAC95]/45 bg-[#1c1815] hover:bg-[#BFAC95] text-[#f7f2ec] hover:text-[#0e0c0b] text-xs sm:text-sm font-mono tracking-wider transition-all duration-200 shadow-sm"
            >
              <FileDown className="w-4 h-4 text-[#BFAC95] group-hover:text-[#0e0c0b] transition-colors" />
              <span className="hidden sm:inline">Resume</span>
            </a>
          </div>
        </div>
      </header>

      {/* HERO SECTION — Editorial Display with SVG Path Drawing */}
      <section className="relative z-10 flex flex-col items-center justify-center pt-8 pb-20 px-6 text-center">
        {/* Animated Path Drawing Component */}
        <div className="w-full max-w-6xl mx-auto">
          <PathDrawingPortfolioHero
            brand="KARL DIVINAGRACIA"
            eyebrow="DE LA SALLE UNIVERSITY • MANILA"
            tagline="Software Engineer & Machine Learning Researcher"
            fromColor="#f0e1cf"
            toColor="#BFAC95"
          />
        </div>

        {/* Interactive Prompt Pill */}
        <button
          type="button"
          onClick={() => setPaletteOpen(true)}
          className="mt-2 inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-[#8C7764]/40 bg-[#151210]/85 hover:border-[#D9C6B0] text-xs sm:text-sm font-mono text-[#D9C6B0] hover:text-[#f7f2ec] transition-all hover:scale-[1.02]"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#BFAC95]" />
          <span>Interactive Portfolio &bull; Press <kbd className="px-1.5 py-0.5 rounded bg-[#26201b] text-[#f7f2ec] mx-0.5">⌘K</kbd> or play with any project below</span>
        </button>

        {/* Editorial Table of Contents / Index */}
        <div id="index" className="w-full max-w-2xl mx-auto mt-10 pt-10 border-t border-[#8C7764]/30">
          <div className="space-y-5 text-left font-serif text-base sm:text-xl md:text-2xl tracking-wide text-[#D9C6B0]">
            <a
              href="#about"
              className="index-item flex items-center justify-between group hover:text-[#f7f2ec] transition-colors"
            >
              <span className="font-semibold uppercase tracking-[0.14em] group-hover:translate-x-1.5 transition-transform">
                About &amp; Profile
              </span>
              <span className="dotted-leader group-hover:border-[#f0e1cf] transition-colors" />
              <span className="font-mono text-sm sm:text-base font-semibold text-[#BFAC95] group-hover:text-[#f7f2ec]">I</span>
            </a>

            <a
              href="#research"
              className="index-item flex items-center justify-between group hover:text-[#f7f2ec] transition-colors"
            >
              <span className="font-semibold uppercase tracking-[0.14em] group-hover:translate-x-1.5 transition-transform">
                AILRIC 2026 Research
              </span>
              <span className="dotted-leader group-hover:border-[#f0e1cf] transition-colors" />
              <span className="font-mono text-sm sm:text-base font-semibold text-[#BFAC95] group-hover:text-[#f7f2ec]">II</span>
            </a>

            <a
              href="#work"
              className="index-item flex items-center justify-between group hover:text-[#f7f2ec] transition-colors"
            >
              <span className="font-semibold uppercase tracking-[0.14em] group-hover:translate-x-1.5 transition-transform">
                Featured Work &amp; Interactive Demos
              </span>
              <span className="dotted-leader group-hover:border-[#f0e1cf] transition-colors" />
              <span className="font-mono text-sm sm:text-base font-semibold text-[#BFAC95] group-hover:text-[#f7f2ec]">III</span>
            </a>

            <a
              href="#demo"
              className="index-item flex items-center justify-between group hover:text-[#f7f2ec] transition-colors"
            >
              <span className="font-semibold uppercase tracking-[0.14em] group-hover:translate-x-1.5 transition-transform">
                Interactive Lab: PinoyBot
              </span>
              <span className="dotted-leader group-hover:border-[#f0e1cf] transition-colors" />
              <span className="font-mono text-sm sm:text-base font-semibold text-[#BFAC95] group-hover:text-[#f7f2ec]">IV</span>
            </a>

            <a
              href="#arsenal"
              className="index-item flex items-center justify-between group hover:text-[#f7f2ec] transition-colors"
            >
              <span className="font-semibold uppercase tracking-[0.14em] group-hover:translate-x-1.5 transition-transform">
                Technical Arsenal
              </span>
              <span className="dotted-leader group-hover:border-[#f0e1cf] transition-colors" />
              <span className="font-mono text-sm sm:text-base font-semibold text-[#BFAC95] group-hover:text-[#f7f2ec]">V</span>
            </a>

            <a
              href="#contact"
              className="index-item flex items-center justify-between group hover:text-[#f7f2ec] transition-colors"
            >
              <span className="font-semibold uppercase tracking-[0.14em] group-hover:translate-x-1.5 transition-transform">
                Contact &amp; Transmissions
              </span>
              <span className="dotted-leader group-hover:border-[#f0e1cf] transition-colors" />
              <span className="font-mono text-sm sm:text-base font-semibold text-[#BFAC95] group-hover:text-[#f7f2ec]">VI</span>
            </a>
          </div>

          {/* Roman Edition & Glyph */}
          <div className="mt-14 text-center text-[#BFAC95]/85 space-y-2">
            <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.32em] font-semibold">v. MMXXVI</p>
            <p className="text-2xl select-none text-[#D9C6B0]">☽</p>
          </div>
        </div>
      </section>

      {/* SECTION I: ABOUT — Smoothly Integrated 3D Tilt Photo & Key Highlights */}
      <section
        id="about"
        className="gsap-section relative z-10 py-28 px-6 md:px-12 max-w-6xl mx-auto border-t border-[#8C7764]/20"
      >
        <div className="gsap-fade-up flex items-center gap-4 mb-10">
          <span className="font-mono text-xs sm:text-sm uppercase tracking-[0.3em] text-[#D9C6B0] font-bold">
            01 / Profile
          </span>
          <div className="flex-1 h-px bg-[#8C7764]/30" />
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
              className="relative group rounded-2xl overflow-hidden border border-[#8C7764]/45 hover:border-[#D9C6B0]/70 bg-[#151210] shadow-2xl will-change-transform"
            >
              <img
                src="./karl.jpg"
                alt="Karl Matthew T. Divinagracia"
                className="w-full h-auto aspect-[4/5] object-cover object-top filter contrast-[1.03] brightness-[0.98] transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0e0c0b] via-transparent to-transparent opacity-85" />

              <div className="absolute bottom-0 left-0 right-0 p-6 text-left">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#BFAC95]/20 border border-[#BFAC95]/45 text-[#f0e1cf] text-xs font-mono uppercase tracking-wider font-semibold mb-2.5 backdrop-blur-md">
                  <GraduationCap className="w-3.5 h-3.5" />
                  De La Salle University
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#f7f2ec] leading-snug">
                  Karl Matthew T. Divinagracia
                </h3>
                <p className="font-mono text-xs sm:text-sm text-[#D9C6B0] flex items-center gap-1.5 mt-1">
                  <MapPin className="w-3.5 h-3.5" />
                  Manila, Philippines
                </p>
              </div>
            </div>

            {/* Coursework snippet card */}
            <div className="p-6 rounded-xl border border-[#8C7764]/30 bg-[#151210]/90 backdrop-blur-sm space-y-2.5 shadow-xl text-left">
              <span className="font-mono text-xs uppercase tracking-widest text-[#D9C6B0] font-bold block">
                Coursework Foundations
              </span>
              <p className="text-sm font-mono leading-relaxed text-[#e2d7cc]/85">
                Algorithms &bull; Data Structures &bull; Machine Learning &bull; Database Systems &bull; Software
                Development &bull; Distributed Systems
              </p>
            </div>
          </div>

          {/* Right Column: Bio Narrative & Key Highlights */}
          <div className="gsap-fade-up md:col-span-7 space-y-7 text-left">
            <h2 className="font-serif text-4xl sm:text-5xl text-[#f7f2ec] tracking-tight leading-[1.12] font-bold">
              Engineering <em className="italic font-normal text-[#D9C6B0]">rigorous software</em>, scalable architectures, and{' '}
              <em className="italic font-normal text-[#D9C6B0]">intelligent systems</em>.
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-[#e6dcd2] font-sans">
              I am a Computer Science undergraduate majoring in Software Technology at{' '}
              <strong className="text-[#f7f2ec] font-semibold">De La Salle University - Manila</strong>, where I maintain First Dean&apos;s Honors with a{' '}
              <strong className="text-[#D9C6B0] font-mono font-bold">3.82 GWA</strong>.
            </p>
            <p className="text-base sm:text-lg leading-relaxed text-[#e6dcd2] font-sans">
              My work converges at the intersection of natural language processing, machine learning
              heuristics, and production-grade full-stack systems. Whether presenting peer-reviewed token
              classification research at national colloquiums, building full-scale mobile &amp; facility
              management platforms, or writing pure-TypeScript AlphaZero RL engines, I focus on clean software
              craftsmanship and empirical problem-solving.
            </p>

            {/* Key Highlights Grid */}
            <div className="p-7 rounded-xl border border-[#8C7764]/35 bg-[#151210]/90 backdrop-blur-sm space-y-5 shadow-xl">
              <div className="flex items-center justify-between pb-3.5 border-b border-[#8C7764]/20">
                <span className="font-mono text-xs sm:text-sm uppercase tracking-widest text-[#D9C6B0] font-bold">
                  Key Highlights
                </span>
                <Award className="w-5 h-5 text-[#BFAC95]" />
              </div>

              <div className="grid grid-cols-2 gap-6 text-left">
                <div>
                  <div className="font-serif text-3xl sm:text-4xl font-bold text-[#f7f2ec]">3.82</div>
                  <div className="font-mono text-xs text-[#D9CEC5]/75 uppercase tracking-wider mt-1">
                    Cumulative GWA (DLSU)
                  </div>
                </div>

                <div>
                  <div className="font-serif text-3xl sm:text-4xl font-bold text-[#D9C6B0]">1st</div>
                  <div className="font-mono text-xs text-[#D9CEC5]/75 uppercase tracking-wider mt-1">
                    Dean&apos;s Honor Lister
                  </div>
                </div>

                <div>
                  <div className="font-serif text-3xl sm:text-4xl font-bold text-[#f7f2ec]">42,000+</div>
                  <div className="font-mono text-xs text-[#D9CEC5]/75 uppercase tracking-wider mt-1">
                    Tokens in Research Corpus
                  </div>
                </div>

                <div>
                  <div className="font-serif text-3xl sm:text-4xl font-bold text-[#D9C6B0]">Top 3</div>
                  <div className="font-mono text-xs text-[#D9CEC5]/75 uppercase tracking-wider mt-1">
                    STEM Capstone (DLSZ)
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#BFAC95] hover:bg-[#D9C6B0] text-[#0e0c0b] text-sm font-mono uppercase tracking-wider font-bold transition-all active:scale-95 shadow-md shadow-[#BFAC95]/15"
              >
                <span>Initiate Contact</span>
                <ChevronRight className="w-4 h-4" />
              </a>
              <a
                href="https://github.com/lraaak"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#8C7764]/45 bg-[#151210] hover:border-[#BFAC95] text-sm font-mono text-[#f7f2ec] transition-colors shadow-sm"
              >
                <GithubIcon className="w-4 h-4 text-[#BFAC95]" />
                <span>github.com/lraaak</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION II: RESEARCH & COLLOQUIUM */}
      <section
        id="research"
        className="gsap-section relative z-10 py-28 px-6 md:px-12 max-w-6xl mx-auto border-t border-[#8C7764]/20"
      >
        <div className="gsap-fade-up flex items-center gap-4 mb-10">
          <span className="font-mono text-xs sm:text-sm uppercase tracking-[0.3em] text-[#D9C6B0] font-bold">
            02 / Peer-Reviewed Research
          </span>
          <div className="flex-1 h-px bg-[#8C7764]/30" />
        </div>

        <div className="gsap-fade-up p-8 md:p-12 rounded-2xl border border-[#8C7764]/35 bg-[#151210]/95 backdrop-blur-md relative overflow-hidden shadow-2xl">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pb-8 border-b border-[#8C7764]/20">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#BFAC95]/15 border border-[#BFAC95]/35 text-[#f0e1cf] text-xs sm:text-sm font-mono uppercase tracking-wider font-semibold">
                <BookOpen className="w-4 h-4 text-[#BFAC95]" />
                <span>AILRIC 2026 Colloquium &bull; University of San Carlos, Cebu</span>
              </div>
              <h3 className="font-serif text-3xl sm:text-4xl font-bold text-[#f7f2ec] tracking-tight leading-tight">
                Word-Level Language Identification in{' '}
                <em className="italic font-normal text-[#D9C6B0]">Code-Switched Filipino-English</em> Documents
              </h3>
              <p className="font-mono text-xs sm:text-sm text-[#D9C6B0] font-semibold">
                Lead Author &amp; Presenter &bull; AI, Language, and Robotics Industry Colloquium (Aug 2026)
              </p>
            </div>

            <div className="shrink-0 md:text-right">
              <span className="font-mono text-xs uppercase tracking-wider text-[#D9CEC5]/65 block">Evaluation Corpus</span>
              <span className="font-serif text-2xl font-bold text-[#D9C6B0]">COHFIE (42K+ tokens)</span>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-10 text-base leading-relaxed text-[#e6dcd2]">
            <div className="space-y-3">
              <h4 className="font-serif text-xl font-bold text-[#f7f2ec] flex items-center gap-2.5">
                <Sparkles className="w-5 h-5 text-[#BFAC95]" />
                The Core Problem
              </h4>
              <p>
                Informal discourse in the Philippines relies on dense, non-linear code-switching
                (intersentential, intrasentential, and intra-word hybrid morphology). Conventional linear
                classifiers (like Logistic Regression) sum up independent n-gram weights and systematically
                fail on hybrid loanwords such as <code className="text-[#f0e1cf] bg-[#1f1a17] px-1.5 py-0.5 rounded font-mono font-semibold">&ldquo;nag-coffee&rdquo;</code> or{' '}
                <code className="text-[#f0e1cf] bg-[#1f1a17] px-1.5 py-0.5 rounded font-mono font-semibold">&ldquo;maghaircut&rdquo;</code> because English character
                sub-clusters outweigh Tagalog prefix markers.
              </p>
            </div>

            <div className="space-y-3">
              <h4 className="font-serif text-xl font-bold text-[#f7f2ec] flex items-center gap-2.5">
                <Cpu className="w-5 h-5 text-[#BFAC95]" />
                The Architectural Solution
              </h4>
              <p>
                We engineered an end-to-end token classification pipeline using Random Forest and SVM
                architectures. By prioritizing rule-based decision trees with sub-word character n-grams, Tagalog
                affix extraction (prefixes, infixes, suffixes, reduplication), and sequential context, the model
                learns hierarchical logic gates rather than naive linear sums, drastically reducing cross-language
                homograph errors.
              </p>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-[#8C7764]/20 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2.5 text-xs sm:text-sm font-mono">
              <span className="px-3 py-1.5 rounded bg-[#0e0c0b] border border-[#8C7764]/35 text-[#f7f2ec]">
                Random Forest
              </span>
              <span className="px-3 py-1.5 rounded bg-[#0e0c0b] border border-[#8C7764]/35 text-[#f7f2ec]">
                Support Vector Machine
              </span>
              <span className="px-3 py-1.5 rounded bg-[#0e0c0b] border border-[#8C7764]/35 text-[#f7f2ec]">
                Sub-Word N-Grams
              </span>
              <span className="px-3 py-1.5 rounded bg-[#0e0c0b] border border-[#8C7764]/35 text-[#f7f2ec]">
                Tagalog Affixes
              </span>
            </div>

            <a
              href="#demo"
              className="inline-flex items-center gap-1.5 text-sm font-mono text-[#D9C6B0] hover:text-[#f7f2ec] font-semibold transition-colors"
            >
              <span>Test Model in Sandbox Below</span>
              <ChevronRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* SECTION III: FEATURED WORK — Playable Interactive Spotlights */}
      <section
        id="work"
        className="gsap-section relative z-10 py-28 px-6 md:px-12 max-w-6xl mx-auto border-t border-[#8C7764]/20"
      >
        <div className="gsap-fade-up flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-12">
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs sm:text-sm uppercase tracking-[0.3em] text-[#D9C6B0] font-bold">
              03 / Selected Works &amp; Live Demos
            </span>
            <div className="w-16 h-px bg-[#8C7764]/30" />
          </div>
          <span className="font-mono text-xs sm:text-sm text-[#BFAC95]">
            ✦ Every telemetry widget below is interactive — try clicking &amp; dragging
          </span>
        </div>

        {/* Feature Spotlight 1: Manong-Aide */}
        <div id="spotlight-manong" className="gsap-spotlight mb-12 scroll-mt-28">
          <AnimatedFeatureSpotlight
            preheaderIcon={<Smartphone className="h-4 w-4 text-[#BFAC95]" />}
            preheaderText="Hybrid Mobile & PWA • Multi-Team Production App"
            heading={
              <>
                Manong-Aide — <em className="italic font-normal text-[#D9C6B0]">On-Demand Condo Services</em>
              </>
            }
            description="Cross-platform service-provider app (iOS, Android & PWA) for Manong, an on-demand condominium marketplace built across a 4-team ecosystem. Engineered end-to-end booking lifecycles, adaptive background GPS tracking with OSRM road-distance sorting, Capacitor Camera billing uploads with magic-byte validation, and Supabase Realtime chat & support ticketing protected by strict PostgreSQL RLS."
            buttonText="Inspect GitHub Repo"
            buttonProps={{
              onClick: () => window.open('https://github.com/PieIsSpy/Manong-Aide', '_blank'),
            }}
            secondaryButtonText="Visit manongph.com"
            secondaryButtonProps={{
              onClick: () => window.open('https://www.manongph.com', '_blank'),
            }}
            renderVisual={<ManongAideWidget />}
          />
        </div>

        {/* Feature Spotlight 2: FYI Student Dashboard */}
        <div id="spotlight-fyi" className="gsap-spotlight mb-12 scroll-mt-28">
          <AnimatedFeatureSpotlight
            preheaderIcon={<Cpu className="h-4 w-4 text-[#BFAC95]" />}
            preheaderText="Full-Stack Machine Learning • DLSU Manila"
            heading={
              <>
                Predict Workload &amp; <em className="italic font-normal text-[#D9C6B0]">Forecast Grades</em>
              </>
            }
            description="FYI is an intelligent academic dashboard built for CS students. Powered by Scikit-Learn Random Forest Regressors tuned with GridSearchCV (5-Fold CV), it forecasts completion hours (R² = 0.68) and grade outcomes (MAE = 0.3 GPA) through automated MySQL relational schemas and a snappy React interface."
            buttonText="Inspect FYI Repository"
            buttonProps={{
              onClick: () => window.open('https://github.com/lraaak/fyi-student-dashboard', '_blank'),
            }}
            renderVisual={<FYIPredictorWidget />}
          />
        </div>

        {/* Feature Spotlight 3: VGC Decision Lab */}
        <div id="spotlight-vgc" className="gsap-spotlight mb-12 scroll-mt-28">
          <AnimatedFeatureSpotlight
            preheaderIcon={<Flame className="h-4 w-4 text-[#BFAC95]" />}
            preheaderText="Game-Theory Solver & AlphaZero RL • Pure TypeScript"
            heading={
              <>
                VGC Decision Lab — <em className="italic font-normal text-[#D9C6B0]">Nash LP &amp; Entity-NNUE</em>
              </>
            }
            description="Simultaneous-move game-theory solver, AlphaZero PUCT-MCTS reinforcement learning engine, and interactive decision visualizer built in ~20,600 lines of pure TypeScript & React (zero Python/PyTorch dependencies). Solves 8×8 zero-sum Nash equilibria via Linear Programming, evaluates 90 6v6 Team Preview plans in <200ms, and runs a Stockfish-style Sparse Entity-NNUE trained on 602 high-Elo replays and 2,000+ MCTS self-play games."
            buttonText="Launch Live Lab"
            buttonProps={{
              onClick: () => window.open('https://vgc-decision-lab.onrender.com/', '_blank'),
            }}
            secondaryButtonText="Inspect GitHub"
            secondaryButtonProps={{
              onClick: () => window.open('https://github.com/lraaak/vgc-decision-lab', '_blank'),
            }}
            renderVisual={<VgcNashWidget />}
          />
        </div>

        {/* Feature Spotlight 4: FabLab Management System */}
        <div id="spotlight-fablab" className="gsap-spotlight mb-16 scroll-mt-28">
          <AnimatedFeatureSpotlight
            preheaderIcon={<Layers className="h-4 w-4 text-[#BFAC95]" />}
            preheaderText="Production Enterprise System • Animo Labs DLSU"
            heading={
              <>
                Role-Based Portals &amp; <em className="italic font-normal text-[#D9C6B0]">Automated Dispatch</em>
              </>
            }
            description="Developed for DLSU Animo Labs, featuring segregated Maker, Client, and Administrator security roles. Automates digital machine reservation queues, tracks equipment operational status, dispatches automated Python email microservices synced with Google Apps Script, and validates reliability with Playwright E2E suites."
            buttonText="Launch Live App"
            buttonProps={{
              onClick: () =>
                window.open('https://fab-lab-attendance-management-syste.vercel.app/', '_blank'),
            }}
            renderVisual={<FabLabWidget />}
          />
        </div>

        {/* Additional Project Archive Grid */}
        <div className="pt-10 border-t border-[#8C7764]/25">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
            <h4 className="font-serif text-2xl sm:text-3xl font-bold text-[#f7f2ec]">
              Additional Repository Archives
            </h4>
            <a
              href="https://github.com/lraaak"
              target="_blank"
              rel="noreferrer"
              className="text-sm font-mono text-[#D9C6B0] hover:text-[#f7f2ec] font-semibold flex items-center gap-1 transition-colors"
            >
              <span>Explore all on GitHub</span>
              <ChevronRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {additionalProjects.map((proj) => (
              <div
                key={proj.id}
                className="p-7 rounded-xl border border-[#8C7764]/30 bg-[#151210]/85 hover:border-[#BFAC95]/60 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between shadow-lg"
              >
                <div>
                  <div className="font-mono text-sm text-[#BFAC95] font-bold mb-2">{proj.num}</div>
                  <h5 className="font-serif text-xl font-bold text-[#f7f2ec] mb-1.5 leading-snug">{proj.title}</h5>
                  <p className="font-mono text-xs sm:text-sm text-[#D9C6B0]/80 mb-3.5">{proj.subtitle}</p>
                  <p className="text-sm sm:text-base text-[#e2d7cc]/85 leading-relaxed font-sans mb-5">
                    {proj.description}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {proj.tags.map((t) => (
                      <span key={t} className="px-2.5 py-1 rounded text-xs font-mono bg-[#0e0c0b] text-[#e2d7cc]/85 border border-[#8C7764]/30">
                        {t}
                      </span>
                    ))}
                  </div>
                  {proj.github && (
                    <a
                      href={proj.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-mono text-[#D9C6B0] hover:text-[#f7f2ec] font-semibold transition-colors"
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

      {/* SECTION IV: INTERACTIVE SANDBOX DEMO */}
      <section
        id="demo"
        className="gsap-section relative z-10 py-28 px-6 md:px-12 max-w-6xl mx-auto border-t border-[#8C7764]/20"
      >
        <div className="gsap-fade-up flex items-center gap-4 mb-10">
          <span className="font-mono text-xs sm:text-sm uppercase tracking-[0.3em] text-[#D9C6B0] font-bold">
            04 / Interactive Experiment
          </span>
          <div className="flex-1 h-px bg-[#8C7764]/30" />
        </div>

        <div className="gsap-fade-up mb-8 space-y-3">
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#f7f2ec] tracking-tight">
            Live Token Classification <em className="italic font-normal text-[#D9C6B0]">Playground</em>
          </h2>
          <p className="text-base sm:text-lg font-sans text-[#e6dcd2]/90 max-w-3xl leading-relaxed">
            Test an interactive client-side preview of the PinoyBot language identification logic.
            Please note this browser sandbox is a simplified simulation for demonstration purposes and
            is not 100% accurate; the complete peer-reviewed machine learning model runs in Python with
            Random Forest cross-validated across 42,000+ COHFIE corpus tokens.
          </p>
        </div>

        <div className="gsap-fade-up">
          <PinoyBotDemo />
        </div>
      </section>

      {/* SECTION V: INTERACTIVE TECHNICAL ARSENAL (Click skills to cross-link projects) */}
      <section
        id="arsenal"
        className="gsap-section relative z-10 py-28 px-6 md:px-12 max-w-6xl mx-auto border-t border-[#8C7764]/20"
      >
        <div className="gsap-fade-up flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs sm:text-sm uppercase tracking-[0.3em] text-[#D9C6B0] font-bold">
              05 / Technical Arsenal
            </span>
            <div className="w-16 h-px bg-[#8C7764]/30" />
          </div>
          <span className="font-mono text-xs sm:text-sm text-[#BFAC95]">
            Click a highlighted skill to see where I shipped it
          </span>
        </div>

        {/* Live Skill-to-Project Cross-Reference Banner */}
        {selectedSkill && (
          <div className="mb-6 p-5 rounded-xl border border-[#BFAC95]/50 bg-[#1c1815] flex flex-wrap items-center justify-between gap-4 shadow-xl animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="space-y-1.5 text-left">
              <div className="font-mono text-xs uppercase tracking-wider text-[#BFAC95]">
                Projects powered by <strong className="text-[#f7f2ec]">{selectedSkill}</strong>
              </div>
              <div className="flex flex-wrap gap-2">
                {skillMatches.length > 0 ? (
                  skillMatches.map((m) => (
                    <button
                      key={m.name}
                      type="button"
                      onClick={() =>
                        document.getElementById(m.targetId)?.scrollIntoView({ behavior: 'smooth' })
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#BFAC95] hover:bg-[#D9C6B0] text-[#0e0c0b] font-mono text-xs font-bold transition-colors"
                    >
                      <span>{m.name}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  ))
                ) : (
                  <span className="font-mono text-xs text-[#D9CEC5]/75">
                    Core foundation across coursework, labs, and prototypes.
                  </span>
                )}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSelectedSkill(null)}
              aria-label="Clear skill filter"
              className="p-1.5 rounded-lg hover:bg-[#2a231e] text-[#D9CEC5]/70 hover:text-[#f7f2ec]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        <div className="gsap-fade-up grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: 'Languages',
              icon: <Code2 className="w-5 h-5" />,
              skills: ['Python', 'TypeScript', 'JavaScript', 'Java', 'C', 'SQL', 'Kotlin'],
            },
            {
              title: 'Machine Learning & Data',
              icon: <Cpu className="w-5 h-5" />,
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
              icon: <Layers className="w-5 h-5" />,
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
              icon: <Database className="w-5 h-5" />,
              skills: ['MySQL', 'PostgreSQL & PL/pgSQL', 'Row-Level Security (RLS)', 'MongoDB'],
            },
            {
              title: 'Platforms & Testing',
              icon: <Compass className="w-5 h-5" />,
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
              icon: <Sparkles className="w-5 h-5" />,
              skills: [
                'Figma UI/UX',
                'Prototyping',
                'Usability Testing',
                'User Research',
                'Agile/Scrum',
                'Colloquium Presentations',
              ],
            },
          ].map((group) => (
            <div
              key={group.title}
              className="p-7 rounded-xl border border-[#8C7764]/30 bg-[#151210]/90 hover:border-[#BFAC95]/50 transition-colors space-y-4 shadow-xl text-left"
            >
              <div className="flex items-center gap-2.5 text-[#D9C6B0]">
                {group.icon}
                <h3 className="font-mono text-sm uppercase tracking-widest font-bold">{group.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => {
                  const hasLinks = Boolean(SKILL_PROJECT_MAP[skill]);
                  const isSelected = selectedSkill === skill;
                  return (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => setSelectedSkill(isSelected ? null : skill)}
                      className={`px-3 py-1.5 rounded text-sm font-mono border transition-all ${
                        isSelected
                          ? 'bg-[#BFAC95] text-[#0e0c0b] border-[#D9C6B0] font-bold scale-105'
                          : hasLinks
                            ? 'bg-[#0e0c0b] border-[#BFAC95]/45 text-[#f7f2ec] hover:border-[#D9C6B0] hover:bg-[#1f1a17] cursor-pointer'
                            : 'bg-[#0e0c0b] border-[#8C7764]/25 text-[#e2d7cc]/80 hover:border-[#8C7764]/50 cursor-pointer'
                      }`}
                    >
                      {skill}
                      {hasLinks && !isSelected ? (
                        <span className="ml-1.5 text-[10px] text-[#BFAC95]">•</span>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION VI: TRANSMISSIONS & CONTACT */}
      <section
        id="contact"
        className="gsap-section relative z-10 py-28 px-6 md:px-12 max-w-6xl mx-auto border-t border-[#8C7764]/20"
      >
        <div className="gsap-fade-up flex items-center gap-4 mb-10">
          <span className="font-mono text-xs sm:text-sm uppercase tracking-[0.3em] text-[#D9C6B0] font-bold">
            06 / Transmissions
          </span>
          <div className="flex-1 h-px bg-[#8C7764]/30" />
        </div>

        <div className="gsap-fade-up p-10 md:p-14 rounded-2xl border border-[#8C7764]/40 bg-[#151210]/95 text-center space-y-7 shadow-2xl">
          <div className="flex justify-center mb-2">
            <img
              src="./karl.jpg"
              alt="Karl Divinagracia"
              className="w-20 h-20 rounded-full object-cover object-top border-2 border-[#BFAC95] shadow-lg"
            />
          </div>

          <span className="font-mono text-xs sm:text-sm uppercase tracking-[0.28em] text-[#D9C6B0] font-bold block">
            Open For Collaborations, Engineering Roles &amp; Research Inquiries
          </span>

          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-[#f7f2ec] tracking-tight leading-tight">
            Let&apos;s build <em className="italic font-normal text-[#D9C6B0]">intelligent systems</em> together.
          </h2>

          <p className="text-base sm:text-lg text-[#e6dcd2]/85 max-w-2xl mx-auto font-sans leading-relaxed">
            Feel free to reach out directly via email, connect on LinkedIn, or inspect my open source
            laboratories on GitHub.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="mailto:mtd28123@gmail.com"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#BFAC95] hover:bg-[#D9C6B0] text-[#0e0c0b] font-mono text-sm uppercase tracking-wider font-bold transition-all active:scale-95 shadow-md shadow-[#BFAC95]/15"
            >
              <Mail className="w-4 h-4" />
              <span>mtd28123@gmail.com</span>
            </a>

            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border border-[#BFAC95]/45 bg-[#1c1815] hover:border-[#D9C6B0] text-[#f7f2ec] font-mono text-sm uppercase tracking-wider transition-all active:scale-95"
            >
              {emailCopied ? (
                <>
                  <Check className="w-4 h-4 text-[#86efac]" />
                  <span className="text-[#86efac]">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-[#BFAC95]" />
                  <span>Copy Email</span>
                </>
              )}
            </button>

            <a
              href="https://drive.google.com/file/d/1zFwlgeaDxsgYstWLG66KwTGHv3hR-Bcm/view?usp=sharing"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg border border-[#BFAC95]/50 bg-[#1c1815] hover:border-[#D9C6B0] text-[#f7f2ec] font-mono text-sm uppercase tracking-wider transition-colors shadow-sm"
            >
              <FileDown className="w-4 h-4 text-[#BFAC95]" />
              <span>View Resume</span>
            </a>
          </div>

          <div className="pt-8 flex flex-wrap items-center justify-center gap-8 font-mono text-sm text-[#e2d7cc]/80">
            <a
              href="https://github.com/lraaak"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 hover:text-[#D9C6B0] transition-colors"
            >
              <GithubIcon className="w-4 h-4 text-[#BFAC95]" />
              <span>GitHub: @lraaak</span>
            </a>

            <a
              href="https://www.linkedin.com/in/karl-divinagracia"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 hover:text-[#D9C6B0] transition-colors"
            >
              <LinkedinIcon className="w-4 h-4 text-[#BFAC95]" />
              <span>LinkedIn: karl-divinagracia</span>
            </a>

            <span className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#BFAC95]" />
              <span>+63 962 813 9088</span>
            </span>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 py-14 px-6 border-t border-[#8C7764]/20 text-center text-sm font-mono text-[#D9C6B0]/85 space-y-3">
        <div className="text-2xl select-none text-[#D9C6B0]">☽</div>
        <p className="tracking-[0.25em] uppercase font-semibold">
          Karl Matthew T. Divinagracia &bull; v. MMXXVI
        </p>
        <p className="text-xs text-[#D9CEC5]/60">
          De La Salle University &bull; Software Technology &bull; First Dean&apos;s Honor Roll
        </p>
      </footer>
    </div>
  );
}

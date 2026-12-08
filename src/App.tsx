import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import PathDrawingPortfolioHero from './components/ui/path-drawing-portfolio-hero';
import { AnimatedFeatureSpotlight } from './components/ui/feature-spotlight';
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
  CheckCircle2,
  Activity,
  Flame,
  MapPin,
  GraduationCap,
  Smartphone,
} from 'lucide-react';

// Register GSAP plugins
gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function App() {
  const mainContainerRef = useRef<HTMLDivElement>(null);

  // GSAP animations with proper React scoping & automatic cleanup
  useGSAP(
    () => {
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
            start: 'top 82%',
            toggleActions: 'play none none reverse',
          },
          opacity: 0,
          y: 32,
          duration: 0.9,
          stagger: 0.14,
          ease: 'power2.out',
        });
      });

      // 3. Project spotlight cards stagger entrance
      ScrollTrigger.batch('.gsap-spotlight', {
        start: 'top 82%',
        onEnter: (batch) => {
          gsap.from(batch, {
            opacity: 0,
            y: 40,
            duration: 0.85,
            stagger: 0.2,
            ease: 'power2.out',
            overwrite: true,
          });
        },
      });
    },
    { scope: mainContainerRef }
  );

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

  return (
    <div
      ref={mainContainerRef}
      className="relative min-h-screen bg-[#0e0c0b] text-[#f7f2ec] selection:bg-[#BFAC95] selection:text-[#0e0c0b] bg-grain"
    >
      {/* Warm sand ambient glow */}
      <div className="fixed inset-0 pointer-events-none editorial-glow z-0" />

      {/* Top Header / Monograph */}
      <header className="sticky top-0 z-30 flex items-center justify-between px-6 py-5 md:px-12 border-b border-[#8C7764]/20 bg-[#0e0c0b]/85 backdrop-blur-md">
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

        <nav className="hidden lg:flex items-center gap-8 font-mono text-xs sm:text-sm uppercase tracking-[0.18em] text-[#e2d7cc]/80">
          <a href="#about" className="hover:text-[#D9C6B0] transition-colors">
            I. About
          </a>
          <a href="#research" className="hover:text-[#D9C6B0] transition-colors">
            II. Research
          </a>
          <a href="#work" className="hover:text-[#D9C6B0] transition-colors">
            III. Work
          </a>
          <a href="#demo" className="hover:text-[#D9C6B0] transition-colors">
            IV. Sandbox
          </a>
          <a href="#arsenal" className="hover:text-[#D9C6B0] transition-colors">
            V. Arsenal
          </a>
          <a href="#contact" className="hover:text-[#D9C6B0] transition-colors">
            VI. Contact
          </a>
        </nav>

        <a
          href="./Divinagracia_Karl_Resume.pdf"
          download
          className="group inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#BFAC95]/45 bg-[#1c1815] hover:bg-[#BFAC95] text-[#f7f2ec] hover:text-[#0e0c0b] text-xs sm:text-sm font-mono tracking-wider transition-all duration-200 shadow-sm"
        >
          <FileDown className="w-4 h-4 text-[#BFAC95] group-hover:text-[#0e0c0b] transition-colors" />
          <span>Resume (PDF)</span>
        </a>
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

        {/* Editorial Table of Contents / Index */}
        <div id="index" className="w-full max-w-2xl mx-auto mt-6 pt-10 border-t border-[#8C7764]/30">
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
                Featured Work &amp; Systems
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

      {/* SECTION I: ABOUT — Smoothly Integrated Photo & Key Highlights */}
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
          {/* Left Column: Framed Archival Photo + Quick Meta */}
          <div className="gsap-fade-up md:col-span-5 space-y-5">
            <div className="relative group rounded-2xl overflow-hidden border border-[#8C7764]/45 bg-[#151210] shadow-2xl">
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
              classification research at national colloquiums, building full-scale facility
              management systems for Animo Labs, or engineering data pipelines, I focus on clean software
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

      {/* SECTION III: FEATURED WORK — AnimatedFeatureSpotlight */}
      <section
        id="work"
        className="gsap-section relative z-10 py-28 px-6 md:px-12 max-w-6xl mx-auto border-t border-[#8C7764]/20"
      >
        <div className="gsap-fade-up flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-12">
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs sm:text-sm uppercase tracking-[0.3em] text-[#D9C6B0] font-bold">
              03 / Selected Works &amp; Spotlights
            </span>
            <div className="w-16 h-px bg-[#8C7764]/30" />
          </div>
          <span className="font-mono text-xs sm:text-sm text-[#D9CEC5]/70">Engineered Platforms &amp; Systems</span>
        </div>

        {/* Feature Spotlight 1: Manong-Aide */}
        <div className="gsap-spotlight mb-12">
          <AnimatedFeatureSpotlight
            preheaderIcon={<Smartphone className="h-4 w-4 text-[#BFAC95]" />}
            preheaderText="Hybrid Mobile & PWA • Multi-Team Production App"
            heading={
              <>
                Manong-Aide — <em className="italic font-normal text-[#D9C6B0]">On-Demand Condo Services</em>
              </>
            }
            description="Cross-platform service-provider app (iOS, Android & PWA) for Manong, an on-demand condominium marketplace built across a 4-team ecosystem. Engineered end-to-end booking lifecycles, adaptive background GPS tracking with OSRM road-distance sorting, Capacitor Camera billing uploads with magic-byte validation, and Supabase Realtime chat & support ticketing protected by strict PostgreSQL RLS."
            buttonText="Inspect Manong-Aide Repo"
            buttonProps={{
              onClick: () => window.open('https://github.com/PieIsSpy/Manong-Aide', '_blank'),
            }}
            renderVisual={
              <div className="w-full max-w-md p-6 rounded-2xl bg-[#1c1815] border border-[#8C7764]/40 shadow-2xl space-y-4 text-left font-mono">
                <div className="flex items-center justify-between pb-3 border-b border-[#8C7764]/20">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-[#86efac]" />
                    <span className="text-sm uppercase font-bold text-[#f7f2ec]">Manong_Aide_Core</span>
                  </div>
                  <a
                    href="https://www.manongph.com"
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-[#D9C6B0] hover:text-[#f7f2ec] underline underline-offset-4 font-semibold"
                  >
                    manongph.com
                  </a>
                </div>

                <div className="grid grid-cols-2 gap-3.5">
                  <div className="p-3.5 rounded-lg bg-[#14110f] border border-white/5">
                    <div className="text-xs text-[#D9CEC5]/70">GPS Heartbeat</div>
                    <div className="text-2xl font-bold text-[#D9C6B0] mt-0.5">15s / 60s</div>
                    <div className="text-xs text-[#D9CEC5]/55 mt-0.5">Active / Idle + OSRM</div>
                  </div>
                  <div className="p-3.5 rounded-lg bg-[#14110f] border border-white/5">
                    <div className="text-xs text-[#D9CEC5]/70">Targets</div>
                    <div className="text-2xl font-bold text-[#BFAC95] mt-0.5">iOS &amp; APK</div>
                    <div className="text-xs text-[#D9CEC5]/55 mt-0.5">Capacitor + PWA</div>
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-[#14110f] border border-white/5 space-y-2 text-xs sm:text-sm">
                  <div className="flex justify-between text-[#f7f2ec]/90">
                    <span>Backend &amp; Auth:</span>
                    <span className="text-[#D9C6B0] font-bold">Supabase + Postgres RLS</span>
                  </div>
                  <div className="flex justify-between text-[#f7f2ec]/90">
                    <span>Billing &amp; Chat:</span>
                    <span className="text-[#D9C6B0] font-bold">Realtime + Private Storage</span>
                  </div>
                  <div className="flex justify-between text-[#f7f2ec]/90">
                    <span>QA Automation:</span>
                    <span className="text-[#BFAC95]">Jest + Robot / Pabot E2E</span>
                  </div>
                </div>
              </div>
            }
          />
        </div>

        {/* Feature Spotlight 2: FYI Student Dashboard */}
        <div className="gsap-spotlight mb-12">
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
            renderVisual={
              <div className="w-full max-w-md p-6 rounded-2xl bg-[#1c1815] border border-[#8C7764]/40 shadow-2xl space-y-4 text-left font-mono">
                <div className="flex items-center justify-between pb-3 border-b border-[#8C7764]/20">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-[#BFAC95]" />
                    <span className="text-sm uppercase font-bold text-[#f7f2ec]">FYI_Inference_Engine</span>
                  </div>
                  <span className="text-xs text-[#D9C6B0] font-semibold">v2.4</span>
                </div>

                <div className="grid grid-cols-2 gap-3.5">
                  <div className="p-3.5 rounded-lg bg-[#14110f] border border-white/5">
                    <div className="text-xs text-[#D9CEC5]/70">Duration Predictor</div>
                    <div className="text-2xl font-bold text-[#D9C6B0] mt-0.5">R² = 0.68</div>
                    <div className="text-xs text-[#D9CEC5]/55 mt-0.5">MAE: 2.7 Hours</div>
                  </div>
                  <div className="p-3.5 rounded-lg bg-[#14110f] border border-white/5">
                    <div className="text-xs text-[#D9CEC5]/70">Grade Forecaster</div>
                    <div className="text-2xl font-bold text-[#BFAC95] mt-0.5">MAE = 0.3</div>
                    <div className="text-xs text-[#D9CEC5]/55 mt-0.5">GPA Scale Target</div>
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-[#14110f] border border-white/5 space-y-2 text-xs sm:text-sm">
                  <div className="flex justify-between text-[#f7f2ec]/90">
                    <span>Validation:</span>
                    <span className="text-[#D9C6B0] font-bold">5-Fold Cross-Val</span>
                  </div>
                  <div className="flex justify-between text-[#f7f2ec]/90">
                    <span>Tuning:</span>
                    <span className="text-[#D9C6B0] font-bold">GridSearchCV (54)</span>
                  </div>
                  <div className="flex justify-between text-[#f7f2ec]/90">
                    <span>Stack:</span>
                    <span className="text-[#BFAC95]">FastAPI + MySQL + React</span>
                  </div>
                </div>
              </div>
            }
          />
        </div>

        {/* Feature Spotlight 3: VGC Decision Lab */}
        <div className="gsap-spotlight mb-12">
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
            renderVisual={
              <div className="w-full max-w-md p-6 rounded-2xl bg-[#1c1815] border border-[#8C7764]/40 shadow-2xl space-y-4 text-left font-mono">
                <div className="flex items-center justify-between pb-3 border-b border-[#8C7764]/20">
                  <div className="flex items-center gap-2">
                    <Activity className="w-4 h-4 text-[#BFAC95]" />
                    <span className="text-sm uppercase font-bold text-[#f7f2ec]">VGC_Decision_Lab</span>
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

                <div className="grid grid-cols-2 gap-3.5">
                  <div className="p-3.5 rounded-lg bg-[#14110f] border border-white/5">
                    <div className="text-xs text-[#D9CEC5]/70">Entity-NNUE Value</div>
                    <div className="text-2xl font-bold text-[#D9C6B0] mt-0.5">89.7%</div>
                    <div className="text-xs text-[#D9CEC5]/55 mt-0.5">Val Sign Acc · 40.7K</div>
                  </div>
                  <div className="p-3.5 rounded-lg bg-[#14110f] border border-white/5">
                    <div className="text-xs text-[#D9CEC5]/70">6v6 Team Preview</div>
                    <div className="text-2xl font-bold text-[#BFAC95] mt-0.5">&lt; 200ms</div>
                    <div className="text-xs text-[#D9CEC5]/55 mt-0.5">75.9% Top-3 · 90 Plans</div>
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-[#14110f] border border-white/5 space-y-2 text-xs sm:text-sm">
                  <div className="flex justify-between text-[#f7f2ec]/90">
                    <span>Solver Core:</span>
                    <span className="text-[#D9C6B0] font-bold">8×8 Nash LP + PUCT-MCTS</span>
                  </div>
                  <div className="flex justify-between text-[#f7f2ec]/90">
                    <span>Neural Stack:</span>
                    <span className="text-[#D9C6B0] font-bold">Pure-TS NNUE + PolicyNet</span>
                  </div>
                  <div className="flex justify-between text-[#f7f2ec]/90">
                    <span>Codebase &amp; QA:</span>
                    <span className="text-[#BFAC95]">20.6K LOC · 6/6 Suites</span>
                  </div>
                </div>
              </div>
            }
          />
        </div>

        {/* Feature Spotlight 4: FabLab Management System */}
        <div className="gsap-spotlight mb-16">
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
            renderVisual={
              <div className="w-full max-w-md p-6 rounded-2xl bg-[#1c1815] border border-[#8C7764]/40 shadow-2xl space-y-4 text-left font-mono">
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

                <div className="grid grid-cols-3 gap-2.5 text-center text-xs sm:text-sm">
                  <div className="p-2.5 rounded bg-[#14110f] border border-white/5">
                    <span className="text-xs text-[#D9CEC5]/65 block">Portal</span>
                    <span className="font-bold text-[#D9C6B0]">Client</span>
                  </div>
                  <div className="p-2.5 rounded bg-[#14110f] border border-white/5">
                    <span className="text-xs text-[#D9CEC5]/65 block">Portal</span>
                    <span className="font-bold text-[#D9C6B0]">Maker</span>
                  </div>
                  <div className="p-2.5 rounded bg-[#14110f] border border-white/5">
                    <span className="text-xs text-[#D9CEC5]/65 block">Portal</span>
                    <span className="font-bold text-[#D9C6B0]">Admin</span>
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-[#14110f] border border-white/5 space-y-2 text-xs sm:text-sm">
                  <div className="flex justify-between text-[#f7f2ec]/90">
                    <span>Queue Sync:</span>
                    <span className="text-[#86efac] font-bold">Real-time Machines</span>
                  </div>
                  <div className="flex justify-between text-[#f7f2ec]/90">
                    <span>Microservices:</span>
                    <span className="text-[#BFAC95]">Python + Apps Script</span>
                  </div>
                  <div className="flex justify-between text-[#f7f2ec]/90">
                    <span>Test Suite:</span>
                    <span className="text-[#D9C6B0]">Playwright E2E</span>
                  </div>
                </div>
              </div>
            }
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

      {/* SECTION V: TECHNICAL ARSENAL */}
      <section
        id="arsenal"
        className="gsap-section relative z-10 py-28 px-6 md:px-12 max-w-6xl mx-auto border-t border-[#8C7764]/20"
      >
        <div className="gsap-fade-up flex items-center gap-4 mb-10">
          <span className="font-mono text-xs sm:text-sm uppercase tracking-[0.3em] text-[#D9C6B0] font-bold">
            05 / Technical Arsenal
          </span>
          <div className="flex-1 h-px bg-[#8C7764]/30" />
        </div>

        <div className="gsap-fade-up grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-7 rounded-xl border border-[#8C7764]/30 bg-[#151210]/90 hover:border-[#BFAC95]/50 transition-colors space-y-4 shadow-xl">
            <div className="flex items-center gap-2.5 text-[#D9C6B0]">
              <Code2 className="w-5 h-5" />
              <h3 className="font-mono text-sm uppercase tracking-widest font-bold">Languages</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {['Python', 'TypeScript', 'JavaScript', 'Java', 'C', 'SQL', 'Kotlin'].map((l) => (
                <span
                  key={l}
                  className="px-3 py-1.5 rounded bg-[#0e0c0b] border border-[#8C7764]/35 text-sm font-mono text-[#f7f2ec]"
                >
                  {l}
                </span>
              ))}
            </div>
          </div>

          <div className="p-7 rounded-xl border border-[#8C7764]/30 bg-[#151210]/90 hover:border-[#BFAC95]/50 transition-colors space-y-4 shadow-xl">
            <div className="flex items-center gap-2.5 text-[#D9C6B0]">
              <Cpu className="w-5 h-5" />
              <h3 className="font-mono text-sm uppercase tracking-widest font-bold">
                Machine Learning &amp; Data
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                'Scikit-learn',
                'PyTorch',
                'Model Evaluation',
                'Feature Extraction',
                'Pandas',
                'NumPy',
                'K-Fold CV',
                'GridSearchCV',
              ].map((m) => (
                <span
                  key={m}
                  className="px-3 py-1.5 rounded bg-[#0e0c0b] border border-[#8C7764]/35 text-sm font-mono text-[#f7f2ec]"
                >
                  {m}
                </span>
              ))}
            </div>
          </div>

          <div className="p-7 rounded-xl border border-[#8C7764]/30 bg-[#151210]/90 hover:border-[#BFAC95]/50 transition-colors space-y-4 shadow-xl">
            <div className="flex items-center gap-2.5 text-[#D9C6B0]">
              <Layers className="w-5 h-5" />
              <h3 className="font-mono text-sm uppercase tracking-widest font-bold">Web &amp; Backend</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                'React',
                'Capacitor (iOS/Android)',
                'Supabase & Realtime',
                'GSAP & ScrollTrigger',
                'FastAPI',
                'Node.js',
                'Express.js',
                'Tailwind CSS',
                'RESTful APIs',
              ].map((w) => (
                <span
                  key={w}
                  className="px-3 py-1.5 rounded bg-[#0e0c0b] border border-[#8C7764]/35 text-sm font-mono text-[#f7f2ec]"
                >
                  {w}
                </span>
              ))}
            </div>
          </div>

          <div className="p-7 rounded-xl border border-[#8C7764]/30 bg-[#151210]/90 hover:border-[#BFAC95]/50 transition-colors space-y-4 shadow-xl">
            <div className="flex items-center gap-2.5 text-[#D9C6B0]">
              <Database className="w-5 h-5" />
              <h3 className="font-mono text-sm uppercase tracking-widest font-bold">Databases</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {['MySQL', 'PostgreSQL & PL/pgSQL', 'Row-Level Security (RLS)', 'MongoDB'].map((d) => (
                <span
                  key={d}
                  className="px-3 py-1.5 rounded bg-[#0e0c0b] border border-[#8C7764]/35 text-sm font-mono text-[#f7f2ec]"
                >
                  {d}
                </span>
              ))}
            </div>
          </div>

          <div className="p-7 rounded-xl border border-[#8C7764]/30 bg-[#151210]/90 hover:border-[#BFAC95]/50 transition-colors space-y-4 shadow-xl">
            <div className="flex items-center gap-2.5 text-[#D9C6B0]">
              <Compass className="w-5 h-5" />
              <h3 className="font-mono text-sm uppercase tracking-widest font-bold">
                Platforms &amp; Testing
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                'Git / GitHub',
                'Jest',
                'Robot Framework',
                'Playwright E2E',
                'Postman',
                'Jupyter Notebook',
                'Vite',
              ].map((t) => (
                <span
                  key={t}
                  className="px-3 py-1.5 rounded bg-[#0e0c0b] border border-[#8C7764]/35 text-sm font-mono text-[#f7f2ec]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="p-7 rounded-xl border border-[#8C7764]/30 bg-[#151210]/90 hover:border-[#BFAC95]/50 transition-colors space-y-4 shadow-xl">
            <div className="flex items-center gap-2.5 text-[#D9C6B0]">
              <Sparkles className="w-5 h-5" />
              <h3 className="font-mono text-sm uppercase tracking-widest font-bold">Methodologies</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                'Figma UI/UX',
                'Prototyping',
                'Usability Testing',
                'User Research',
                'Agile/Scrum',
                'Colloquium Presentations',
              ].map((m) => (
                <span
                  key={m}
                  className="px-3 py-1.5 rounded bg-[#0e0c0b] border border-[#8C7764]/35 text-sm font-mono text-[#f7f2ec]"
                >
                  {m}
                </span>
              ))}
            </div>
          </div>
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

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <a
              href="mailto:mtd28123@gmail.com"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#BFAC95] hover:bg-[#D9C6B0] text-[#0e0c0b] font-mono text-sm uppercase tracking-wider font-bold transition-all active:scale-95 shadow-md shadow-[#BFAC95]/15"
            >
              <Mail className="w-4 h-4" />
              <span>mtd28123@gmail.com</span>
            </a>

            <a
              href="./Divinagracia_Karl_Resume.pdf"
              download
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg border border-[#BFAC95]/50 bg-[#1c1815] hover:border-[#D9C6B0] text-[#f7f2ec] font-mono text-sm uppercase tracking-wider transition-colors shadow-sm"
            >
              <FileDown className="w-4 h-4 text-[#BFAC95]" />
              <span>Download Full Resume</span>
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

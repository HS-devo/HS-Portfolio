import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, ChevronLeft, Play, Pause } from 'lucide-react';
import { PIPELINE_ITEMS, type PipelineItem } from '../data/portfolio';
import { FactoryBackground } from './FactoryBackground';

const conveyorItems: PipelineItem[] = Array(10).fill(PIPELINE_ITEMS).flat();

function renderPipelineContent(id: PipelineItem['id']): React.ReactNode {
  switch (id) {
    case 'education':
      return (
        <ul className="list-disc pl-4 space-y-2">
          <li>
            <strong>Master of Data Science</strong> - Universiti Teknologi PETRONAS
          </li>
          <li>
            <strong>B.A.Sc. Occupational Health &amp; Safety</strong> - Toronto Metropolitan University
          </li>
          <li>
            <strong>B.Sc. Honours Science</strong> (Psychology Minor) - University of Waterloo
          </li>
        </ul>
      );
    case 'projects':
      return (
        <ul className="list-disc pl-4 space-y-2">
          <li>
            <a
              href="#noise-exposure-analytics"
              className="text-[var(--accent-orange)] hover:underline font-semibold inline-flex items-center gap-1"
            >
              NIOSH Noise Exposure Analytics <span aria-hidden="true">↗</span>
            </a>{' '}
            — Automated OHS pipeline &amp; predictive modeling (
            <a
              href="https://github.com/HS-devo/noise-exposure-ohs"
              target="_blank"
              rel="noreferrer"
              className="text-[var(--accent-blue)] hover:underline"
            >
              GitHub &amp; Case Study
            </a>
            )
          </li>
          <li>
            <a
              href="#zero-incident-simulator"
              className="text-[var(--accent-orange)] hover:underline font-semibold inline-flex items-center gap-1"
            >
              Zero-Incident Simulator <span aria-hidden="true">↗</span>
            </a>{' '}
            — Interactive workplace safety arcade simulation
          </li>
          <li>Accidents data analysis system for Amusement rides</li>
          <li>Microbial Fuel Cell research</li>
          <li>Magnetorheological Fluids study</li>
          <li>Alfred - Smart cane for navigation and safety</li>
        </ul>
      );
    case 'honors':
      return (
        <ul className="list-disc pl-4 space-y-2">
          <li>1st Place in Social Innovation Summit</li>
          <li>BCRSP &amp; James McLellan OHS Awards</li>
          <li>Canada Millennium &amp; QEII Scholarships</li>
          <li>Bronze &amp; Silver Medals (Canadian National Science Fair)</li>
        </ul>
      );
  }
}

export function ExperiencePipeline() {
  const [activeIndex, setActiveIndex] = useState(16);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isInteracting, setIsInteracting] = useState(false);
  const [windowWidth, setWindowWidth] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 1024
  );

  const collapseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const advanceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearScheduledAdvance = useCallback(() => {
    if (collapseTimerRef.current !== null) {
      clearTimeout(collapseTimerRef.current);
      collapseTimerRef.current = null;
    }
    if (advanceTimerRef.current !== null) {
      clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Expand newly selected card after track settles
  useEffect(() => {
    setIsExpanded(false);
    const expandTimeout = setTimeout(() => {
      setIsExpanded(true);
    }, 800);
    return () => clearTimeout(expandTimeout);
  }, [activeIndex]);

  // Auto-play cycle (paused while hovering or focusing inside the active card)
  useEffect(() => {
    clearScheduledAdvance();
    if (isAutoPlaying && isExpanded && !isInteracting) {
      collapseTimerRef.current = setTimeout(() => {
        setIsExpanded(false);
        advanceTimerRef.current = setTimeout(() => {
          setActiveIndex((prev) => (prev + 1) % conveyorItems.length);
        }, 500);
      }, 4500);
    }
    return clearScheduledAdvance;
  }, [isExpanded, isAutoPlaying, isInteracting, clearScheduledAdvance]);

  const changeIndex = useCallback(
    (delta: number) => {
      setIsAutoPlaying(false);
      clearScheduledAdvance();
      const step = () => {
        setActiveIndex((prev) => {
          const next = prev + delta;
          if (next < 0) return conveyorItems.length - 1;
          return next % conveyorItems.length;
        });
      };

      if (isExpanded) {
        setIsExpanded(false);
        advanceTimerRef.current = setTimeout(step, 400);
      } else {
        step();
      }
    },
    [isExpanded, clearScheduledAdvance]
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      changeIndex(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      changeIndex(1);
    }
  };

  const isMobile = windowWidth < 768;
  const expandedWidth = Math.min(windowWidth - 48, 500);
  const expandedHeight = isMobile ? 420 : 520;
  const scannerWidth = Math.min(windowWidth - 32, 380);
  const scannerHeight = isMobile ? 320 : 420;

  const trackX =
    windowWidth / 2 - (activeIndex * 232 + (isExpanded ? expandedWidth / 2 : 100));

  return (
    <section
      id="portfolio"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label="Experience and credentials pipeline"
      className="py-24 relative overflow-hidden bg-[var(--bg)] min-h-[780px] flex flex-col justify-center border-b border-[var(--border)] focus:outline-none"
    >
      <FactoryBackground />

      <div className="text-center mb-12 relative z-30 px-4">
        <h2 className="font-bold text-4xl md:text-5xl uppercase mb-4 text-[var(--text-main)]">
          Data Pipeline
        </h2>
        <p className="text-[var(--text-dim)] font-mono text-sm">
          {isAutoPlaying && !isInteracting
            ? 'Processing multifaceted experience... (hover card to pause)'
            : isInteracting
              ? 'Paused on focus — explore details freely'
              : 'Manual control active — use arrows or playback controls'}
        </p>
      </div>

      <div className="relative w-full h-[560px] flex items-center z-20">
        {/* Scanner Overlay */}
        <motion.div
          animate={{ opacity: isExpanded ? 0 : 1 }}
          transition={{ duration: 0.4 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 scanner-voxel pointer-events-none z-20 flex flex-col items-center justify-center"
          style={{ width: scannerWidth, height: scannerHeight }}
          aria-hidden="true"
        >
          <div className="absolute -top-6 bg-[var(--bg)] px-4 text-[var(--accent-orange)] font-sans text-[10px] tracking-widest uppercase border-4 border-[var(--voxel-shadow)] py-1 whitespace-nowrap shadow-[4px_4px_0px_var(--voxel-shadow)]">
            EXPERIENCE_SCANNER_v1.0
          </div>
          <motion.div
            animate={{ top: ['5%', '95%', '5%'] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            className="absolute w-full h-[8px] bg-[var(--accent-orange)] shadow-[0_0_20px_var(--accent-orange)] opacity-80"
          />
        </motion.div>

        {/* Experience Track */}
        <motion.div
          className="flex gap-8 absolute left-0 items-center"
          animate={{ x: trackX }}
          transition={{ type: 'spring', stiffness: 150, damping: 20 }}
        >
          {conveyorItems.map((item, index) => {
            const isActive = index === activeIndex;
            const expanded = isActive && isExpanded;
            const Icon = item.icon;

            return (
              <motion.div
                key={`${item.id}-${index}`}
                onMouseEnter={isActive ? () => setIsInteracting(true) : undefined}
                onMouseLeave={isActive ? () => setIsInteracting(false) : undefined}
                onFocus={isActive ? () => setIsInteracting(true) : undefined}
                onBlur={isActive ? () => setIsInteracting(false) : undefined}
                animate={{
                  width: expanded ? expandedWidth : 200,
                  height: expanded ? expandedHeight : 200,
                  opacity: isActive ? 1 : 0.4,
                  scale: isActive ? 1 : 0.85,
                }}
                transition={{ type: 'spring', stiffness: 150, damping: 20 }}
                className={`bento-card shrink-0 ${item.borderClassName} ${
                  isActive ? 'z-10 shadow-2xl shadow-[var(--accent-blue)]/10' : 'z-0'
                }`}
              >
                <div className="flex items-center gap-3 relative z-10 pt-1 mb-2">
                  <motion.div
                    animate={{
                      scale: expanded ? (isMobile ? 1.2 : 1.4) : 1,
                      originX: 0,
                      originY: 0.5,
                    }}
                    transition={{ type: 'spring', stiffness: 150, damping: 20 }}
                  >
                    <Icon className="w-6 h-6" style={{ color: item.iconColor }} aria-hidden="true" />
                  </motion.div>

                  <motion.h3
                    animate={{ fontSize: expanded ? (isMobile ? '24px' : '32px') : '18px' }}
                    transition={{ type: 'spring', stiffness: 150, damping: 20 }}
                    className="font-bold uppercase"
                  >
                    {item.title}
                  </motion.h3>
                </div>

                <AnimatePresence>
                  {expanded && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ delay: 0.4 }}
                      className={`mt-2 flex-1 text-[#f5f5fa] bg-black/50 p-4 rounded backdrop-blur-sm border border-white/5 font-sans ${
                        isMobile ? 'text-sm' : 'text-base'
                      } font-medium leading-relaxed relative z-10 overflow-y-auto scrollbar-thin pr-2`}
                    >
                      {renderPipelineContent(item.id)}
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="absolute -bottom-10 -right-10 opacity-10" aria-hidden="true">
                  <Icon size={150} />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Playback Controls */}
      <div className="relative mt-8 flex items-center justify-center gap-6 z-40">
        <button
          type="button"
          onClick={() => changeIndex(-1)}
          aria-label="Previous pipeline card"
          className="w-12 h-12 border-4 border-[var(--voxel-shadow)] flex items-center justify-center hover:bg-[var(--accent-blue)] hover:text-black transition-colors bg-[var(--bg)] shadow-[4px_4px_0px_0px_var(--voxel-shadow)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none cursor-pointer"
        >
          <ChevronLeft aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => setIsAutoPlaying((prev) => !prev)}
          aria-label={isAutoPlaying ? 'Pause pipeline auto-play' : 'Resume pipeline auto-play'}
          className="w-12 h-12 border-4 border-[var(--voxel-shadow)] flex items-center justify-center hover:bg-[var(--accent-orange)] hover:text-black transition-colors bg-[var(--bg)] shadow-[4px_4px_0px_0px_var(--voxel-shadow)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none cursor-pointer"
        >
          {isAutoPlaying ? <Pause size={20} aria-hidden="true" /> : <Play size={20} aria-hidden="true" />}
        </button>

        <button
          type="button"
          onClick={() => changeIndex(1)}
          aria-label="Next pipeline card"
          className="w-12 h-12 border-4 border-[var(--voxel-shadow)] flex items-center justify-center hover:bg-[var(--accent-blue)] hover:text-black transition-colors bg-[var(--bg)] shadow-[4px_4px_0px_0px_var(--voxel-shadow)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none cursor-pointer"
        >
          <ChevronRight aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}

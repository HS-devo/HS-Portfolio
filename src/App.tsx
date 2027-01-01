import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Linkedin, Github } from 'lucide-react';
import { getEmbeddedProjectByHash, PROFILE_LINKS } from './data/portfolio';
import { FeaturedProjects } from './components/FeaturedProjects';
import { ExperiencePipeline } from './components/ExperiencePipeline';
import { EmbeddedProjectView } from './components/EmbeddedProjectView';

const MARQUEE_SEGMENTS = Array.from({ length: 8 });

export default function App() {
  const [activeHash, setActiveHash] = useState(
    typeof window !== 'undefined' ? window.location.hash : ''
  );

  useEffect(() => {
    const handleHashChange = () => {
      setActiveHash(window.location.hash);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const embeddedProject = getEmbeddedProjectByHash(activeHash);

  const handleBackToPortfolio = () => {
    window.location.hash = 'featured-projects';
    setActiveHash('#featured-projects');
    requestAnimationFrame(() => {
      document.getElementById('featured-projects')?.scrollIntoView({ behavior: 'smooth' });
    });
  };

  if (embeddedProject) {
    return <EmbeddedProjectView project={embeddedProject} onBack={handleBackToPortfolio} />;
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-main)] selection:bg-[var(--accent-orange)] selection:text-black overflow-x-hidden">
      {/* Navigation */}
      <nav
        aria-label="Primary navigation"
        className="fixed top-0 left-0 right-0 z-[120] h-16 flex items-center justify-between px-6 md:px-12 pointer-events-none"
      >
        <div className="flex items-center gap-4 pointer-events-auto">
          <a
            href="#about"
            className="h-10 px-3 bg-black text-[var(--crane-yellow)] border-4 border-[var(--voxel-shadow)] flex items-center justify-center font-bold shadow-[4px_4px_0px_0px_var(--voxel-shadow)] whitespace-nowrap"
          >
            Hassan S
          </a>
        </div>

        <div className="flex gap-4 sm:gap-6 text-xs sm:text-sm font-mono uppercase tracking-widest pointer-events-auto bg-black/70 backdrop-blur-sm px-4 py-2 border border-white/10">
          <a href="#about" className="hover:text-[var(--accent-orange)] transition-colors">
            About
          </a>
          <a href="#featured-projects" className="hover:text-[var(--accent-orange)] transition-colors">
            Projects
          </a>
          <a href="#portfolio" className="hover:text-[var(--accent-orange)] transition-colors">
            Pipeline
          </a>
          <a href="#contact" className="hover:text-[var(--accent-orange)] transition-colors">
            Contact
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <header
        className="min-h-screen flex flex-col justify-center px-6 md:px-12 pt-20 pb-12 relative overflow-hidden"
        id="about"
      >
        <div className="max-w-7xl mx-auto w-full z-10">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-bold text-[10vw] md:text-[8vw] leading-[0.85] uppercase tracking-tight mb-6">
              Data Science <br />
              <span
                className="text-[var(--crane-yellow)] drop-shadow-md"
                style={{ textShadow: '4px 4px 0px var(--voxel-shadow)' }}
              >
                &amp; Safety
              </span>{' '}
              <br />
              Innovation
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-12 border-t border-[var(--border)] pt-8"
          >
            <h2 className="text-xl md:text-2xl text-[var(--accent-orange)] font-medium max-w-3xl leading-snug">
              I am an OHS Specialist and Data Scientist with over 10 years of industry experience.
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-12 max-w-4xl text-[var(--text-dim)] text-lg leading-relaxed space-y-6"
          >
            <p>
              I help workplaces solve complex safety challenges through a strategic blend of domain
              expertise, technical acumen, and forward-thinking vision.
            </p>
            <p>
              My background spans the full spectrum of occupational health and safety. With over a
              decade of experience in construction—including bridge, rail, tunneling, high-rise, and
              utilities—I specialize in investigations, policy reviews, risk assessments, and
              evaluating safety systems.
            </p>
            <p>
              I believe the future of workplace safety lies at the intersection of domain expertise
              and emerging technology. Currently, I am focused on how innovations in autonomous
              systems, digital simulation, and predictive analytics can revolutionize harm
              prevention and operational excellence.
            </p>
            <p>
              Beyond my professional life, I am deeply committed to community development and
              health-focused charitable work. I am always open to discussing the evolution of OHS,
              data-driven innovations, or potential collaborations. Let&apos;s connect.
            </p>
          </motion.div>
        </div>

        {/* Decorative Ambience */}
        <div
          className="absolute top-1/4 right-10 w-96 h-96 bg-[var(--accent-orange)]/5 rounded-full blur-[100px] -z-0 pointer-events-none"
          aria-hidden="true"
        />
      </header>

      {/* Seamless Marquee Ticker */}
      <div
        className="py-4 border-y border-[var(--border)] overflow-hidden bg-white/5 relative"
        aria-hidden="true"
      >
        <div className="marquee-track font-mono text-sm uppercase tracking-widest flex gap-8 items-center">
          {MARQUEE_SEGMENTS.map((_, i) => (
            <React.Fragment key={i}>
              <span className="whitespace-nowrap">Data Science</span>
              <span className="text-[var(--accent-orange)]">///</span>
              <span className="whitespace-nowrap">Occupational Health &amp; Safety</span>
              <span className="text-[var(--accent-orange)]">///</span>
              <span className="whitespace-nowrap">Technology</span>
              <span className="text-[var(--accent-orange)]">///</span>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Always-Visible Featured Projects */}
      <FeaturedProjects />

      {/* Interactive Experience Pipeline */}
      <ExperiencePipeline />

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 md:px-12 relative bg-[var(--bg)]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="max-w-2xl">
            <h2 className="font-bold text-5xl md:text-7xl uppercase mb-8 leading-none">
              Get in <br />
              <span className="text-[var(--accent-orange)]">Touch</span>
            </h2>
            <p className="text-[var(--text-dim)] text-xl leading-relaxed mb-8 font-medium">
              Open to discussing the evolution of OHS, data-driven innovations, or potential
              technical collaborations.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href={PROFILE_LINKS.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 px-8 py-4 bg-black text-white border-4 border-[var(--voxel-shadow)] shadow-[6px_6px_0px_var(--voxel-shadow)] hover:bg-[var(--accent-blue)] hover:text-black transition-all hover:-translate-y-1 active:translate-y-0 active:shadow-none font-bold uppercase tracking-wider"
              >
                <Linkedin size={20} aria-hidden="true" /> LinkedIn
              </a>
              <a
                href={PROFILE_LINKS.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 px-8 py-4 bg-black text-white border-4 border-[var(--voxel-shadow)] shadow-[6px_6px_0px_var(--voxel-shadow)] hover:bg-[var(--accent-orange)] hover:text-black transition-all hover:-translate-y-1 active:translate-y-0 active:shadow-none font-bold uppercase tracking-wider"
              >
                <Github size={20} aria-hidden="true" /> GitHub
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[var(--border)] py-12 px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6 max-w-7xl mx-auto w-full">
        <div className="font-bold text-2xl uppercase">Hassan S</div>
        <div className="text-[var(--text-dim)] text-sm font-mono text-center md:text-left">
          © {new Date().getFullYear()} Data Science &amp; Safety Innovation
        </div>
        <div className="flex gap-4">
          <a
            href={PROFILE_LINKS.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
            className="w-12 h-12 border-4 border-[var(--voxel-shadow)] flex items-center justify-center hover:bg-[var(--accent-blue)] hover:text-black transition-colors shadow-[4px_4px_0px_0px_var(--voxel-shadow)]"
          >
            <Linkedin size={20} aria-hidden="true" />
          </a>
          <a
            href={PROFILE_LINKS.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            className="w-12 h-12 border-4 border-[var(--voxel-shadow)] flex items-center justify-center hover:bg-[var(--accent-orange)] hover:text-black transition-colors shadow-[4px_4px_0px_0px_var(--voxel-shadow)]"
          >
            <Github size={20} aria-hidden="true" />
          </a>
        </div>
      </footer>
    </div>
  );
}

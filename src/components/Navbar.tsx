import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Moon, Sun } from 'lucide-react';
import { motion, AnimatePresence, useScroll } from 'motion/react';
import { Magnetic } from './Magnetic';
import { AmbientAudioToggle } from './AmbientAudioToggle';
import { useTheme } from '../context/ThemeContext';

interface NavbarProps {
  onOpenProjectConsultation: () => void;
}

const NAV_LINKS = [
  { href: '#studio', label: 'Studio', number: '01' },
  { href: '#traverse', label: 'Traverse', number: '02', tag: '3D Spatial' },
  { href: '#work', label: 'Work', number: '03', tag: 'Monograph' },
  { href: '#materials', label: 'Materials', number: '04' },
  { href: '#approach', label: 'Practice', number: '05' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenProjectConsultation }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-canvas/92 backdrop-blur-md border-b border-ink/10 py-3.5 shadow-[0_4px_24px_rgba(0,0,0,0.06)]'
            : 'bg-transparent py-4 sm:py-6 md:py-7'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 md:px-12 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Single Text Element Wordmark */}
          <a
            href="#"
            className="text-base sm:text-lg font-serif tracking-[0.24em] font-medium text-ink hover:opacity-70 transition-opacity whitespace-nowrap shrink-0"
          >
            ATELIER / 08
          </a>

          {/* Zone 2: Clean 5-Link Architectural Navigation */}
          <nav className="hidden lg:flex items-center gap-8 xl:gap-10 text-[11px] uppercase tracking-[0.22em] font-medium text-ink-soft/75">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="hover:text-ink transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-ink hover:after:w-full after:transition-all after:duration-300 whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Theme Toggle, Soundscape Toggle, Primary CTA & Mobile Trigger */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              className="hidden sm:inline-flex items-center justify-center w-[34px] h-[34px] border border-ink/20 hover:border-ink/50 hover:bg-stone/60 text-ink transition-all duration-200 cursor-pointer shrink-0"
              title={isDark ? 'Switch to Light Alabaster mode' : 'Switch to Charcoal Dark mode'}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              aria-pressed={isDark}
            >
              {isDark ? (
                <Sun className="w-3.5 h-3.5 text-ink transition-transform duration-300" />
              ) : (
                <Moon className="w-3.5 h-3.5 text-ink transition-transform duration-300" />
              )}
            </button>

            <AmbientAudioToggle variant="navbar" className="hidden sm:block" />

            <Magnetic strength={0.22} maxDisplacement={4}>
              <button
                type="button"
                onClick={onOpenProjectConsultation}
                className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-[10px] uppercase tracking-[0.2em] font-medium bg-ink text-canvas hover:bg-ink-soft transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Inquire</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </Magnetic>

            <button
              type="button"
              onClick={toggleTheme}
              className="sm:hidden flex items-center justify-center w-10 h-10 text-ink hover:opacity-75 focus:outline-none cursor-pointer"
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              aria-pressed={isDark}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden flex items-center justify-center w-10 h-10 -mr-2 text-ink hover:opacity-75 focus:outline-none focus-visible:ring-1 focus-visible:ring-ink cursor-pointer"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Global Slim Scroll Progress Hairline */}
        <motion.div
          style={{ scaleX: scrollYProgress, originX: 0 }}
          className="absolute bottom-0 left-0 right-0 h-[1px] bg-ink/25"
        />
      </header>

      {/* Full-Screen Editorial Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 bg-canvas flex flex-col justify-between overflow-y-auto no-scrollbar lg:hidden"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-ink/10">
              <span className="text-base font-serif tracking-[0.24em] font-medium text-ink">
                ATELIER / 08
              </span>
              <div className="flex items-center gap-1 -mr-2">
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="flex items-center justify-center w-10 h-10 text-ink hover:opacity-75 focus:outline-none cursor-pointer"
                  aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                >
                  {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-center w-11 h-11 text-ink hover:opacity-75 focus:outline-none cursor-pointer"
                  aria-label="Close navigation menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <nav className="flex-1 flex flex-col justify-center px-6 sm:px-10 py-4 divide-y divide-ink/10">
              {[...NAV_LINKS, { href: '#services', label: 'Services', number: '06' }, { href: '#contact', label: 'Contact', number: '07' }].map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35, delay: 0.035 * idx, ease: [0.16, 1, 0.3, 1] }}
                  className="min-h-[48px] flex items-center justify-between py-2.5 text-ink hover:text-muted transition-colors"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-[10px] text-muted">{link.number}</span>
                    <span className="text-xl sm:text-3xl font-serif font-light tracking-[-0.01em]">
                      {link.label}
                    </span>
                  </div>
                  {'tag' in link && link.tag && (
                    <span className="text-[10px] uppercase tracking-[0.18em] font-mono text-muted">
                      {link.tag}
                    </span>
                  )}
                </motion.a>
              ))}
            </nav>

            <div className="px-6 pt-4 pb-[calc(1.25rem+env(safe-area-inset-bottom,0px))] border-t border-ink/10 space-y-3.5 bg-stone/35">
              <AmbientAudioToggle variant="mobile" />

              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenProjectConsultation();
                }}
                className="w-full min-h-[46px] flex items-center justify-center gap-2 py-3 px-6 text-xs uppercase tracking-[0.2em] font-medium bg-ink text-canvas hover:bg-ink-soft transition-colors cursor-pointer"
              >
                <span>Start a Project Consultation</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <div className="flex items-center justify-between text-[10px] text-muted tracking-[0.16em] uppercase font-mono pt-1">
                <span>Ahmedabad · 23°02&apos;N</span>
                <span>Commissions Open</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

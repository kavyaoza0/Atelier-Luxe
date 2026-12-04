import React from 'react';
import { ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-canvas text-ink border-t border-ink/12 pt-14 sm:pt-16 pb-12">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 md:px-12">
        {/* Top Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-8 sm:gap-10 md:gap-12 pb-12 sm:pb-16 border-b border-ink/10">
          {/* Wordmark and statement */}
          <div className="sm:col-span-2 md:col-span-5 space-y-4">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                scrollToTop();
              }}
              className="text-xl font-serif tracking-[0.2em] font-medium text-ink block"
            >
              ATELIER / 08
            </a>
            <p className="text-xs sm:text-sm text-muted font-light max-w-sm leading-relaxed">
              Interior architecture, considered materials, and enduring spaces crafted for quiet contemplation and everyday living.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <span className="text-[11px] uppercase tracking-[0.2em] text-muted block mb-3 font-medium">
              Navigation
            </span>
            <ul className="grid grid-cols-2 sm:grid-cols-1 gap-y-1 gap-x-4 text-xs uppercase tracking-[0.16em] text-ink/75">
              <li>
                <a href="#studio" className="hover:text-ink transition-colors py-1.5 inline-block">Studio</a>
              </li>
              <li>
                <a href="#traverse" className="hover:text-ink transition-colors py-1.5 inline-block">Traverse Space</a>
              </li>
              <li>
                <a href="#work" className="hover:text-ink transition-colors py-1.5 inline-block">Selected Work</a>
              </li>
              <li>
                <a href="#materials" className="hover:text-ink transition-colors py-1.5 inline-block">Materials &amp; Craft</a>
              </li>
              <li>
                <a href="#services" className="hover:text-ink transition-colors py-1.5 inline-block">Practice</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-ink transition-colors py-1.5 inline-block">Inquire</a>
              </li>
            </ul>
          </div>

          {/* Studio Connections */}
          <div className="md:col-span-4 space-y-3">
            <span className="text-[11px] uppercase tracking-[0.2em] text-muted block mb-3 font-medium">
              Correspondence
            </span>
            <div className="space-y-2 text-xs text-ink/80 font-light">
              <p>Sindhu Bhavan Road, Ahmedabad, India</p>
              <p>
                <a href="mailto:studio@atelier08.design" className="hover:text-ink underline decoration-muted/40 underline-offset-4 transition-colors py-1 inline-block">
                  studio@atelier08.design
                </a>
              </p>
              <p>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-ink underline decoration-muted/40 underline-offset-4 transition-colors py-1 inline-block">
                  Instagram: @atelier08.studio ↗
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted font-light">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-center sm:text-left">
            <span>© {currentYear} ATELIER / 08. All rights reserved.</span>
            <span aria-hidden="true" className="opacity-40">·</span>
            <span className="italic font-serif text-sm text-ink">Made with intention.</span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-4 py-2 border border-ink/18 hover:border-ink hover:text-ink transition-colors uppercase tracking-[0.16em] text-[11px] min-h-[40px] cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};

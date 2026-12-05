'use client';

import { Search, History, HelpCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/ThemeToggle';

interface HeaderProps {
  onOpenHistory?: () => void;
  onBrowseVerses?: () => void;
  onHowItWorks?: () => void;
}

const Header = ({ onOpenHistory, onBrowseVerses, onHowItWorks }: HeaderProps) => {
  const handleScroll = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border w-full">
      <div className="container mx-auto px-3 sm:px-4 py-2.5 sm:py-3 flex items-center justify-between gap-2 max-w-7xl">
        {/* Brand Logo & Name */}
        <div 
          className="flex items-center gap-2 sm:gap-3 cursor-pointer select-none shrink-0"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <div className="h-9 w-9 sm:h-10 sm:w-10 rounded-xl shadow-divine overflow-hidden shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" className="h-full w-full" aria-label="VerseFinder logo">
              <defs>
                <linearGradient id="hdrBgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#5ca1ff" />
                  <stop offset="100%" stopColor="#3b82f6" />
                </linearGradient>
                <linearGradient id="hdrHatGrad" x1="20%" y1="0%" x2="80%" y2="100%">
                  <stop offset="0%" stopColor="#f87171" />
                  <stop offset="35%" stopColor="#dc2626" />
                  <stop offset="100%" stopColor="#991b1b" />
                </linearGradient>
              </defs>
              <rect width="128" height="128" rx="30" fill="url(#hdrBgGrad)" />
              <g fill="none" stroke="#ffffff" strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M36 45h19a10 10 0 0 1 10 10v41a10 10 0 0 0-10-10H36z" />
                <path d="M94 45H75a10 10 0 0 0-10 10v41a10 10 0 0 1 10-10h19z" />
              </g>
              <g>
                <path
                  d="M30 42 C28 34, 24 31, 20 34 C18 24.5, 25.5 17, 37 17 C46.5 17, 52 24, 51 32.5 Z"
                  fill="url(#hdrHatGrad)"
                />
                <path
                  d="M31 36 C28.5 30, 29.5 23.5, 35 21"
                  fill="none"
                  stroke="#7f1d1d"
                  strokeWidth="2"
                  strokeLinecap="round"
                  opacity="0.4"
                />
                <circle cx="19" cy="35.5" r="5.2" fill="#ffffff" />
                <rect
                  x="27"
                  y="34.5"
                  width="27"
                  height="9.2"
                  rx="4.6"
                  transform="rotate(-30 40.5 39.1)"
                  fill="#ffffff"
                />
              </g>
            </svg>
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-bold text-foreground leading-tight">VerseFinder</h1>
            <p className="text-[10px] sm:text-xs text-muted-foreground hidden md:block">Discover Bible verses through voice</p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <nav className="flex items-center gap-1 sm:gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={onHowItWorks || (() => handleScroll('how-it-works'))}
              className="text-xs sm:text-sm hidden lg:inline-flex h-8 sm:h-9 px-2 sm:px-3"
            >
              <HelpCircle className="h-4 w-4 mr-1 opacity-70" />
              How it Works
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={onOpenHistory}
              className="text-xs sm:text-sm h-8 sm:h-9 px-2 sm:px-3 flex items-center"
            >
              <History className="h-4 w-4 sm:mr-1.5 text-primary shrink-0" />
              <span className="hidden sm:inline">History</span>
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={onBrowseVerses || (() => handleScroll('main-app'))}
              className="text-xs sm:text-sm h-8 sm:h-9 px-2 sm:px-3 flex items-center"
            >
              <Search className="h-4 w-4 sm:mr-1.5 shrink-0" />
              <span className="hidden sm:inline">Browse</span>
              <span className="sm:hidden text-xs">Search</span>
            </Button>
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
};

export default Header;

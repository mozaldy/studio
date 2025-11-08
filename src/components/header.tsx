'use client';

import { useEffect, useState } from 'react';
import { portfolioData } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Button } from './ui/button';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled ? 'bg-background/80 backdrop-blur-lg border-b' : 'bg-transparent'
      )}
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <a href="#" className="font-headline text-2xl font-bold text-primary">
          OrbitFolio
        </a>
        <nav className="hidden md:flex items-center space-x-2">
          {portfolioData.nav.map((item) => (
            <Button asChild variant="ghost" key={item.name}>
              <a href={item.href}>{item.name}</a>
            </Button>
          ))}
          <Button asChild>
            <a href="#contact">{portfolioData.hero.callToAction}</a>
          </Button>
        </nav>
      </div>
    </header>
  );
}

'use client';

import { portfolioData } from '@/lib/data';
import { Button } from './ui/button';
import { HeroCanvas } from './hero-canvas';
import { ArrowDown } from 'lucide-react';

export function HeroSection() {
  const { name, title, description, callToAction } = portfolioData.hero;

  return (
    <section
      id="home"
      className="relative flex h-screen min-h-[800px] w-full flex-col items-center justify-center overflow-hidden text-center"
    >
      <HeroCanvas />
      <div className="relative z-10 flex flex-col items-center">
        <h1 className="font-headline text-5xl font-bold tracking-tighter md:text-7xl lg:text-8xl">
          {name}
        </h1>
        <p className="mt-4 max-w-xl text-lg text-muted-foreground md:text-xl">
          {title}
        </p>
        <p className="mt-4 max-w-2xl text-base text-muted-foreground/80 md:text-lg">
          {description}
        </p>
        <Button asChild size="lg" className="mt-8">
          <a href="#projects">
            {callToAction}
            <ArrowDown className="ml-2 h-5 w-5 animate-bounce" />
          </a>
        </Button>
      </div>
    </section>
  );
}

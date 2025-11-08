'use client';

import { portfolioData } from '@/lib/data';
import { Button } from './ui/button';
import { HeroCanvas } from './hero-canvas';
import { ArrowDown } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { TechnologyLogos, techLogoMap } from './technology-logos';

export function HeroSection() {
  const { name, title, description, callToAction } = portfolioData.hero;
  const developerImage = PlaceHolderImages.find((img) => img.id === 'developer-photo');
  const skills = portfolioData.about.skills.map(s => s.name);

  return (
    <section
      id="home"
      className="relative flex h-screen min-h-[800px] w-full flex-col items-center justify-center overflow-hidden text-center"
    >
      <HeroCanvas />
      <div className="relative z-10 flex flex-col items-center">
        {developerImage && (
          <div className="mb-8 h-48 w-48">
            <Image
              src={developerImage.imageUrl}
              alt="Developer portrait"
              width={192}
              height={192}
              className="rounded-full border-4 border-primary/50 object-cover shadow-lg"
              priority
              data-ai-hint={developerImage.imageHint}
            />
          </div>
        )}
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
      <TechnologyLogos logos={skills.map(s => techLogoMap[s]).filter(Boolean)} />
    </section>
  );
}

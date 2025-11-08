'use client';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import React from 'react';

const ReactLogo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="-10.5 -9.45 21 18.9" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <circle cx="0" cy="0" r="2" fill="currentColor"></circle>
    <g stroke="currentColor" strokeWidth="1" fill="none">
      <ellipse rx="10" ry="4.5"></ellipse>
      <ellipse rx="10" ry="4.5" transform="rotate(60)"></ellipse>
      <ellipse rx="10" ry="4.5" transform="rotate(120)"></ellipse>
    </g>
  </svg>
);

const NextLogo = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path fillRule="evenodd" clipRule="evenodd" d="M64 128C99.3462 128 128 99.3462 128 64C128 28.6538 99.3462 0 64 0C28.6538 0 0 28.6538 0 64C0 99.3462 28.6538 128 64 128ZM39.5 43.5L88.5 43.5L88.5 49.5L52 49.5L52 78L46 78L46 43.5L39.5 43.5ZM91 49.5L81.5 84.5L75 84.5L84.5 49.5L91 49.5Z" fill="currentColor"/>
    </svg>
);

const ThreeLogo = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 125 125" {...props}>
        <path d="M111.43,84.62,65.31,109.81a1.64,1.64,0,0,1-1.62,0L17.57,84.62a1.63,1.63,0,0,1-.81-1.41V40.79a1.63,1.63,0,0,1,.81-1.41L63.69,14.19a1.64,1.64,0,0,1,1.62,0l46.12,25.19a1.63,1.63,0,0,1,.81,1.41V83.21A1.63,1.63,0,0,1,111.43,84.62ZM64.5,16,19.2,40.79v42.4L64.5,108,109.8,83.21V40.79Z" fill="currentColor"/>
    </svg>
);

const TypescriptLogo = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path fill="#007ACC" d="M0 0H128V128H0V0Z"/>
        <path fillRule="evenodd" clipRule="evenodd" d="M93.3138 64.3125H81.3392V52.2727H93.3138V40.2614H58.2618V52.2727H69.8527V93.5H81.4037V64.3125H93.3138ZM46.9427 40.2614H35V93.5H46.9427V81.7614H58.4086V93.5H70.1359V40.2614H58.4086V52.0114H46.9427V40.2614Z" fill="white"/>
    </svg>
);

const NodeLogo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 250 288.7" {...props}><path fill="currentColor" d="M125 0l125 72.2v144.3l-125 72.2L0 216.5V72.2L125 0zm97.2 195.8c-2-3.5-4.4-6.4-7-8.9-6-5.5-13.6-8.2-22.8-8.2-8.3 0-15.5 2.1-21.5 6.3-5.2 3.6-9.1 8.4-11.7 14.5-2.2 5.1-3.3 10.6-3.3 16.5 0 6.1 1.2 11.7 3.6 16.9 2.5 5.5 6.4 9.9 11.6 13.3 5.7 3.6 12.5 5.5 20.3 5.5 8.9 0 16.5-2.6 22.8-7.8 5.7-4.8 10-10.8 12.8-18H187c-2 4.4-4.8 8.1-8.4 11s-7.8 4.9-12.7 6-9.9 1.6-15.1 1.6c-11.2 0-21-2.9-29.3-8.8-8.3-5.9-14.4-14.2-18.3-25-3.1-8.9-4.7-18.4-4.7-28.5 0-9.8 1.5-19.2 4.6-28.3 3.6-9.9 9.6-17.6 18-23.2 8.7-5.9 19.1-8.8 31.3-8.8 10.3 0 19.4 2.5 27.3 7.4 7.2 4.5 12.9 10.9 16.9 19.2h-35.1c-2.2-4.1-5.1-7.4-8.7-9.9-4.3-2.9-9.1-4.3-14.5-4.3-6.1 0-11.4 1.7-15.8 5.1-4.3 3.3-7.5 7.8-9.4 13.6-1.5 4.3-2.3 8.9-2.3 13.7 0 5.4 1 10.5 3.1 15.3 2.1 4.8 5.4 8.6 9.8 11.3 4.4 2.7 9.4 4.1 15 4.1 4.5 0 8.6-1 12.3-2.9s6.8-4.7 9.2-8.3zm-77-62.9c-2-3.5-4.4-6.4-7-8.9-6-5.5-13.6-8.2-22.8-8.2-8.3 0-15.5 2.1-21.5 6.3-5.2 3.6-9.1 8.4-11.7 14.5-2.2 5.1-3.3 10.6-3.3 16.5 0 6.1 1.2 11.7 3.6 16.9 2.5 5.5 6.4 9.9 11.6 13.3 5.7 3.6 12.5 5.5 20.3 5.5 8.9 0 16.5-2.6 22.8-7.8 5.7-4.8 10-10.8 12.8-18h-35.1c-2 4.4-4.8 8.1-8.4 11-3.6 2.9-7.8 4.9-12.7 6-5.1.9-9.9 1.6-15.1 1.6-11.2 0-21-2.9-29.3-8.8-8.3-5.9-14.4-14.2-18.3-25-3.1-8.9-4.7-18.4-4.7-28.5 0-9.8 1.5-19.2 4.6-28.3 3.6-9.9 9.6-17.6 18-23.2 8.7-5.9 19.1-8.8 31.3-8.8 10.3 0 19.4 2.5 27.3 7.4 7.2 4.5 12.9 10.9 16.9 19.2h-35.1c-2.2-4.1-5.1-7.4-8.7-9.9-4.3-2.9-9.1-4.3-14.5-4.3-6.1 0-11.4 1.7-15.8 5.1-4.3 3.3-7.5 7.8-9.4 13.6-1.5 4.3-2.3 8.9-2.3 13.7 0 5.4 1 10.5 3.1 15.3 2.1 4.8 5.4 8.6 9.8 11.3 4.4 2.7 9.4 4.1 15 4.1 4.5 0 8.6-1 12.3-2.9 3.7-1.9 6.8-4.7 9.2-8.3z"/></svg>
);


const GraphQL = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" {...props}>
        <path d="M200,400A200,200,0,1,1,341.2,58.8,200,200,0,0,1,200,400ZM58.8,341.2a197.8,197.8,0,0,1,0-282.4,197.8,197.8,0,0,1,282.4,0,197.8,197.8,0,0,1,0,282.4,197.8,197.8,0,0,1-282.4,0Z" fill="currentColor"/><path d="M199.3,27.5a172.5,172.5,0,1,1-122,50.5A172.5,172.5,0,0,1,199.3,27.5Zm0-25a197.5,197.5,0,1,0,139.6,58,197.5,197.5,0,0,0-139.6-58Z" fill="currentColor"/><polygon points="200 40.8 107.5 67.9 107.5 174.5 200 227.1 292.5 174.5 292.5 67.9 200 40.8" fill="none" stroke="currentColor" strokeMiterlimit="10" strokeWidth="20"/><polygon points="200 227.1 107.5 281.3 107.5 332.1 200 359.2 292.5 332.1 292.5 281.3 200 227.1" fill="none" stroke="currentColor" strokeMiterlimit="10" strokeWidth="20"/><line x1="107.5" y1="174.5" x2="292.5" y2="281.3" fill="none" stroke="currentColor" strokeMiterlimit="10" strokeWidth="20"/><line x1="292.5" y1="174.5" x2="107.5" y2="281.3" fill="none" stroke="currentColor" strokeMiterlimit="10" strokeWidth="20"/><circle cx="200" cy="40.8" r="28.3" fill="currentColor"/><circle cx="107.5" cy="67.9" r="28.3" fill="currentColor"/><circle cx="107.5" cy="174.5" r="28.3" fill="currentColor"/><circle cx="200" cy="227.1" r="28.3" fill="currentColor"/><circle cx="292.5" cy="174.5" r="28.3" fill="currentColor"/><circle cx="292.5" cy="67.9" r="28.3" fill="currentColor"/><circle cx="107.5" cy="281.3" r="28.3" fill="currentColor"/><circle cx="107.5" cy="332.1" r="28.3" fill="currentColor"/><circle cx="200" cy="359.2" r="28.3" fill="currentColor"/><circle cx="292.5" cy="332.1" r="28.3" fill="currentColor"/><circle cx="292.5" cy="281.3" r="28.3" fill="currentColor"/>
    </svg>
);


export const techLogoMap: { [key: string]: React.ElementType } = {
  'React / Next.js': ReactLogo,
  'Three.js / WebGL': ThreeLogo,
  'TypeScript': TypescriptLogo,
  'Node.js': NodeLogo,
  'GraphQL': GraphQL,
};

type LogoComponent = React.ElementType;

const getRandomPosition = (width: number, height: number) => ({
  x: Math.random() * width,
  y: Math.random() * height,
});

export function TechnologyLogos({ logos }: { logos: LogoComponent[] }) {
  const [positions, setPositions] = useState<Array<{ x: number, y: number }>>([]);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setPositions(
      logos.map(() => ({
        x: window.innerWidth / 2,
        y: window.innerHeight / 2,
      }))
    );
    const timer = setTimeout(() => setAnimate(true), 100);
    return () => clearTimeout(timer);
  }, [logos]);

  useEffect(() => {
    if (animate) {
      setPositions(
        logos.map(() => getRandomPosition(window.innerWidth, window.innerHeight))
      );
    }
  }, [animate, logos]);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      {logos.map((Logo, index) => (
        <div
          key={index}
          className={cn(
            'absolute text-primary/30 transition-all duration-1000 ease-out',
            animate ? 'opacity-100' : 'opacity-0'
          )}
          style={{
            left: positions[index]?.x,
            top: positions[index]?.y,
            transitionDelay: `${animate ? index * 50 : 0}ms`,
            transform: `translate(-50%, -50%) scale(${animate ? 1 : 0.2})`,
          }}
        >
          <Logo className="h-10 w-10 md:h-16 md:w-16" />
        </div>
      ))}
    </div>
  );
}

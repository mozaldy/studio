'use client';
import { useEffect, useState, useMemo } from 'react';
import { cn } from '@/lib/utils';
import React from 'react';

const ReactLogo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="-10.5 -9.45 21 18.9" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <circle cx="0" cy="0" r="2" fill="currentColor"></circle>
    <g stroke="currentColor" strokeWidth="1" fill="none">
      <ellipse rx="10" ry="4.5"></ellipse>
      <ellipse rx="10" ry="4=" transform="rotate(60)"></ellipse>
      <ellipse rx="10" ry="4.5" transform="rotate(120)"></ellipse>
    </g>
  </svg>
);

const NextLogo = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path fillRule="evenodd" clipRule="evenodd" d="M64 128C99.3462 128 128 99.3462 128 64C128 28.6538 99.3462 0 64 0C28.6538 0 0 28.6538 0 64C0 99.3462 28.6538 128 64 128ZM39.5 43.5L88.5 43.5L88.5 49.5L52 49.5L52 78L46 78L46 43.5L39.5 43.5ZM91 49.5L81.5 84.5L75 84.5L84.5 49.5L91 49.5Z" fill="currentColor"/>
    </svg>
);

const TypescriptLogo = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path fill="#007ACC" d="M0 0H128V128H0V0Z"/>
        <path fillRule="evenodd" clipRule="evenodd" d="M93.3138 64.3125H81.3392V52.2727H93.3138V40.2614H58.2618V52.2727H69.8527V93.5H81.4037V64.3125H93.3138ZM46.9427 40.2614H35V93.5H46.9427V81.7614H58.4086V93.5H70.1359V40.2614H58.4086V52.0114H46.9427V40.2614Z" fill="white"/>
    </svg>
);

const PythonLogo = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M14.25 21.75C12.18 21.75 10.5 20.07 10.5 18V13.5H7.5V9.75C7.5 7.68 9.18 6 11.25 6H15C16.24 6 17.25 7.01 17.25 8.25V9.75H13.5V13.5H18.75C20.82 13.5 22.5 15.18 22.5 17.25C22.5 19.32 20.82 21 18.75 21H16.5C15.93 21 15.42 20.82 15 20.51V20.49C14.73 20.73 14.5 21.25 14.5 21.75H14.25Z" fill="#306998"/>
        <path d="M9.75 2.25C11.82 2.25 13.5 3.93 13.5 6V10.5H16.5V14.25C16.5 16.32 14.82 18 12.75 18H9C7.76 18 6.75 16.99 6.75 15.75V14.25H10.5V10.5H5.25C3.18 10.5 1.5 8.82 1.5 6.75C1.5 4.68 3.18 3 5.25 3H7.5C8.07 3 8.58 3.18 9 3.49V3.51C9.27 3.27 9.5 2.75 9.5 2.25H9.75Z" fill="#FFD43B"/>
    </svg>
);

const CLogo = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M16.29,7.182c-1.125-1.141-2.61-1.848-4.29-1.848-3.404,0-6.166,2.762-6.166,6.166,0,3.404,2.762,6.166,6.166,6.166,1.68,0,3.165-0.707,4.29-1.848" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="m15,11.5h2.5c1.38,0,2.5,1.12,2.5,2.5s-1.12,2.5-2.5,2.5h-2.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="m15,8.5h2.5c1.38,0,2.5,1.12,2.5,2.5s-1.12,2.5-2.5,2.5h-2.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);


export const techLogoMap: { [key: string]: React.ElementType } = {
  'React': ReactLogo,
  'Next.js': NextLogo,
  'TypeScript': TypescriptLogo,
  'Python': PythonLogo,
  'C': CLogo,
};

type LogoComponent = React.ElementType;

const getRandomPosition = (width: number, height: number, margin: number) => ({
  x: Math.random() * (width - 2 * margin) + margin,
  y: Math.random() * (height - 2 * margin) + margin,
});


export function TechnologyLogos({ logos }: { logos: LogoComponent[] }) {
  const [positions, setPositions] = useState<Array<{ x: number, y: number, tx: number, ty: number }>>([]);
  const [animate, setAnimate] = useState(false);

  const initialPositions = useMemo(() => {
    if (typeof window === 'undefined') return [];
    const margin = 100; // Keep logos away from the edges
    return logos.map(() => getRandomPosition(window.innerWidth, window.innerHeight, margin));
  }, [logos]);

  useEffect(() => {
    setPositions(
      logos.map(() => ({
        x: window.innerWidth / 2,
        y: window.innerHeight / 2,
        tx: 0,
        ty: 0,
      }))
    );
    const timer = setTimeout(() => setAnimate(true), 100);
    return () => clearTimeout(timer);
  }, [logos]);

  useEffect(() => {
    if (animate) {
      // Set initial target positions
      setPositions(currentPositions =>
        currentPositions.map((pos, index) => ({
          ...pos,
          x: initialPositions[index].x,
          y: initialPositions[index].y,
          tx: 0,
          ty: 0,
        }))
      );
      
      const interval = setInterval(() => {
        setPositions(currentPositions =>
            currentPositions.map((pos, index) => ({
              ...pos,
              tx: (Math.random() - 0.5) * 40, // max translation X (px)
              ty: (Math.random() - 0.5) * 40, // max translation Y (px)
            }))
        );
      }, 4000); 

      return () => clearInterval(interval);
    }
  }, [animate, logos, initialPositions]);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      {logos.map((Logo, index) => (
        <div
          key={index}
          className={cn(
            'absolute text-primary/30',
            animate ? 'opacity-100' : 'opacity-0'
          )}
          style={{
            left: positions[index]?.x,
            top: positions[index]?.y,
            transitionProperty: 'transform, opacity, top, left',
            transitionDuration: animate ? '4000ms' : '1000ms',
            transitionTimingFunction: 'ease-in-out',
            transitionDelay: `${animate && index * 50}ms`,
            transform: `translate(calc(-50% + ${positions[index]?.tx || 0}px), calc(-50% + ${positions[index]?.ty || 0}px)) scale(${animate ? 1 : 0.2})`,
          }}
        >
          <Logo className="h-10 w-10 md:h-16 md:w-16" />
        </div>
      ))}
    </div>
  );
}

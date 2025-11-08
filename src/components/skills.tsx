'use client';

import type { Skill } from '@/lib/types';
import { Progress } from './ui/progress';
import { useEffect, useRef, useState } from 'react';
import { useOnScreen } from '@/hooks/use-on-screen';

export function Skills({ skills }: { skills: Skill[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useOnScreen(ref);
  const [progressValues, setProgressValues] = useState<Record<string, number>>(
    skills.reduce((acc, skill) => ({ ...acc, [skill.name]: 0 }), {})
  );

  useEffect(() => {
    if (isVisible) {
      const timers = skills.map((skill) => {
        let start = 0;
        const end = skill.level;
        if (start === end) {
            setProgressValues(prev => ({...prev, [skill.name]: end}));
            return;
        }

        const duration = 1000;
        const increment = end / (duration / 16); 

        const timer = setInterval(() => {
          start += increment;
          if (start >= end) {
            start = end;
            clearInterval(timer);
          }
          setProgressValues(prev => ({...prev, [skill.name]: start}));
        }, 16);
        return timer;
      });

      return () => timers.forEach(timer => timer && clearInterval(timer));
    }
  }, [isVisible, skills]);

  return (
    <div ref={ref} className="space-y-6">
      {skills.map((skill) => (
        <div key={skill.name}>
          <div className="flex justify-between">
            <p className="font-medium">{skill.name}</p>
            <p className="text-sm text-muted-foreground">{Math.round(progressValues[skill.name])}%</p>
          </div>
          <Progress value={progressValues[skill.name]} className="mt-2 h-2" />
        </div>
      ))}
    </div>
  );
}

import { portfolioData } from '@/lib/data';
import { Skills } from './skills';

export function AboutSection() {
  const { description, skills } = portfolioData.about;

  return (
    <section id="about" className="w-full bg-card">
      <div className="container mx-auto grid gap-12 md:grid-cols-2">
        <div className="flex flex-col justify-center">
          <h2 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">About Me</h2>
          <p className="mt-4 text-muted-foreground md:text-xl/relaxed">
            {description}
          </p>
        </div>
        <div className="flex flex-col justify-center space-y-4">
          <h3 className="font-headline text-3xl font-bold tracking-tighter">My Skillset</h3>
          <Skills skills={skills.filter(s => !['Python', 'C'].includes(s.name))} />
        </div>
      </div>
    </section>
  );
}

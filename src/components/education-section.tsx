import { portfolioData } from '@/lib/data';
import { Card, CardDescription, CardHeader, CardTitle } from './ui/card';
import { GraduationCap } from 'lucide-react';

export function EducationSection() {
  const { education } = portfolioData;

  return (
    <section id="education" className="w-full">
      <div className="container mx-auto flex flex-col items-center text-center">
        <h2 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">Education</h2>
        <p className="mt-4 max-w-2xl text-muted-foreground md:text-xl/relaxed">
          My academic journey and formal qualifications.
        </p>
      </div>
      <div className="container mx-auto mt-12 grid gap-8 md:grid-cols-2">
        {education.map((item, index) => (
          <Card key={index} className="flex items-center p-6 transition-all duration-300 hover:bg-card/80 hover:shadow-primary/10 hover:shadow-lg">
            <div className="mr-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <GraduationCap className="h-6 w-6" />
              </div>
            </div>
            <div>
              <CardHeader className="p-0">
                <CardTitle className="text-xl">{item.institution}</CardTitle>
                <CardDescription className="pt-1">{item.degree}</CardDescription>
                <p className="pt-1 text-sm text-muted-foreground">{item.period}</p>
              </CardHeader>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}

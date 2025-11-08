import Image from 'next/image';
import { portfolioData } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from './ui/carousel';
import { Github, Globe } from 'lucide-react';

export function ProjectsSection() {
  const { projects } = portfolioData;

  const getImageById = (id: string) => {
    return PlaceHolderImages.find((img) => img.id === id);
  };

  return (
    <section id="projects" className="w-full bg-background">
      <div className="container mx-auto flex flex-col items-center text-center">
        <h2 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">Featured Projects</h2>
        <p className="mt-4 max-w-2xl text-muted-foreground md:text-xl/relaxed">
          Here are some of the projects I'm most proud of.
        </p>
      </div>
      <div className="container mx-auto mt-12">
        <Carousel opts={{ loop: true }} className="w-full">
          <CarouselContent>
            {projects.map((project, index) => {
              const imageData = getImageById(project.image);
              return (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    <Card className="flex h-full flex-col overflow-hidden transition-all duration-300 hover:shadow-primary/20 hover:shadow-lg">
                      <CardHeader>
                        {imageData && (
                          <div className="aspect-video overflow-hidden rounded-md border">
                            <Image
                              src={imageData.imageUrl}
                              alt={project.title}
                              width={600}
                              height={400}
                              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                              data-ai-hint={imageData.imageHint}
                            />
                          </div>
                        )}
                        <CardTitle className="pt-4 text-left">{project.title}</CardTitle>
                      </CardHeader>
                      <CardContent className="flex-grow text-left">
                        <CardDescription>{project.description}</CardDescription>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {project.tags.map((tag) => (
                            <Badge key={tag} variant="secondary">{tag}</Badge>
                          ))}
                        </div>
                      </CardContent>
                      <CardFooter className="flex justify-end gap-2">
                        {project.liveUrl && (
                          <Button asChild variant="outline">
                            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                              <Globe /> Live Demo
                            </a>
                          </Button>
                        )}
                        {project.repoUrl && (
                          <Button asChild>
                            <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                              <Github /> View Code
                            </a>
                          </Button>
                        )}
                      </CardFooter>
                    </Card>
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious className="ml-12" />
          <CarouselNext className="mr-12" />
        </Carousel>
      </div>
    </section>
  );
}

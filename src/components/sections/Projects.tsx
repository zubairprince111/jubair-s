import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ExternalLink, Code2 } from 'lucide-react';

const projects = [
  {
    id: "experience1",
    title: "Pneumonia Detection from Chest X-ray Images",
    description: "Developed a deep learning model to detect pneumonia from chest X-ray images. The model achieved high accuracy and was deployed as a web application.",
    liveUrl: "#",
    githubUrl: "#"
  },
  {
    id: "experience2",
    title: "Real-Time Face Recognition System",
    description: "Built a real-time face recognition system using OpenCV and deep learning. The system can identify and track faces in a live video stream.",
    liveUrl: "#",
    githubUrl: "#"
  },
  {
    id: "experience3",
    title: "Personal Portfolio Website",
    description: "Designed and developed a personal portfolio website to showcase my skills and projects. The website is fully responsive and built with modern web technologies.",
    liveUrl: "#",
    githubUrl: "#"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="bg-secondary/50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-24">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            My Projects
          </h2>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => {
            const projectImage = PlaceHolderImages.find(p => p.id === project.id);
            return (
              <Card key={project.id} className="flex flex-col overflow-hidden transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-xl">
                <CardHeader>
                  <CardTitle>{project.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  {projectImage && (
                    <div className="aspect-w-16 aspect-h-9 mb-4">
                       <Image
                         src={projectImage.imageUrl}
                         alt={projectImage.description}
                         data-ai-hint={projectImage.imageHint}
                         width={600}
                         height={400}
                         className="rounded-md object-cover"
                       />
                    </div>
                  )}
                  <CardDescription>{project.description}</CardDescription>
                </CardContent>
                <CardFooter className="flex justify-start space-x-4">
                  <Button asChild>
                    <Link href={project.liveUrl}>
                      <ExternalLink />
                      Live Site
                    </Link>
                  </Button>
                  <Button variant="secondary" asChild>
                    <Link href={project.githubUrl}>
                      <Code2 />
                      GitHub
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ExternalLink, Github, Hourglass } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import React from 'react';

const projects = {
  ai: [
    {
      id: "krishibondhu-ai",
      title: "KrishiBondhu Ai",
      role: "AI Researcher",
      description: "KrishiBondhu AI is more than an app — it is a friend of every Bangladeshi farmer, standing beside you in your fields, guiding your hands, and listening to your worries. We understand that farming is more than work — it’s a way of life, a connection to the soil, and the heartbeat of our villages.",
      liveUrl: "https://krishibondhu-ai.vercel.app/",
      githubUrl: "https://github.com/zubairprince111/KrishiBondhu-Ai"
    },
    {
      id: "glamora",
      title: "Glamora",
      role: "AI Developer",
      description: "An AI-powered beauty salon booking and management system, designed to streamline appointment scheduling and enhance the customer experience.",
      liveUrl: "https://ai-salon-projectbyprince.vercel.app/",
      githubUrl: "https://github.com/zubairprince111/New-Ai-Integrated-updated-salon-project"
    },
    {
      id: "pockets",
      title: "POCKETS",
      role: "Full Stack Developer",
      description: "A simple and intuitive cost management system designed for bachelors or students to easily track expenses and manage their budgets.",
      liveUrl: "https://pockets-bd.vercel.app/",
      githubUrl: "https://github.com/zubairprince111/pockets-bd"
    }
  ],
  video: [
     {
      id: "the-storyteller",
      title: "The Storyteller",
      role: "Video Editor",
      description: "Behind the Lens I turn moments into memories and outfits into statements. Specializing in wedding and fashion video editing, I create visuals that are not just seen, but felt. From moody, cinematic hues to high-energy cuts, my goal is to make every frame look its absolute best.\n\nSoftware I Use:\nDaVinci Resolve\nAdobe Premiere Pro\nCapCut",
      liveUrl: "https://www.instagram.com/thezustudioo?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
    },
    {
      id: "creative-sandbox",
      title: "The Creative Sandbox",
      role: "Video Editor",
      description: "Where I experiment with new styles, VFX, and visual storytelling",
      liveUrl: "https://drive.google.com/file/d/1tLTp9bokKP8qpgraxaBaNGVZjSAda6Ht/view?usp=drive_link",
    }
  ]
};

type Project = {
  id: string;
  title: string;
  role: string;
  description: string;
  liveUrl?: string;
  githubUrl?: string;
};

const ProjectCard = ({ project }: { project: Project }) => {
  const projectImage = PlaceHolderImages.find(p => p.id === project.id);
  return (
    <Card className="flex flex-col overflow-hidden transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-xl">
      <CardHeader>
        <CardTitle>{project.title}</CardTitle>
        <p className="text-sm text-muted-foreground font-medium">{project.role}</p>
      </CardHeader>
      <CardContent className="flex-grow">
        {projectImage && (
          <div className="aspect-video relative mb-4">
             <Image
               src={projectImage.imageUrl}
               alt={projectImage.description}
               data-ai-hint={projectImage.imageHint}
               fill
               className="rounded-md object-cover"
             />
          </div>
        )}
        <p className="text-sm text-foreground/80 whitespace-pre-line">{project.description}</p>
      </CardContent>
      <CardFooter className="flex justify-start space-x-2">
        {project.liveUrl && (
          <Button asChild size="sm">
            <Link href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="mr-2"/>
              View Project
            </Link>
          </Button>
        )}
        {project.githubUrl && (
          <Button variant="secondary" size="sm" asChild>
            <Link href={project.githubUrl} target="_blank" rel="noopener noreferrer">
              <Github className="mr-2"/>
              GitHub
            </Link>
          </Button>
        )}
      </CardFooter>
    </Card>
  );
};

const ComingSoonCard = () => (
    <Card className="flex flex-col overflow-hidden items-center justify-center text-center p-6 bg-secondary/20 border-dashed">
        <Hourglass className="h-12 w-12 text-muted-foreground mb-4"/>
        <h3 className="text-lg font-semibold text-foreground">More Projects Coming Soon</h3>
        <p className="text-sm text-muted-foreground mt-2">I'm always working on something new. Check back later!</p>
    </Card>
)

const ProjectGrid = ({ projects }: { projects: Project[] }) => (
  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
    {projects.map((project) => <ProjectCard key={project.id} project={project} />)}
    <ComingSoonCard />
  </div>
);

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            My Portfolio
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            A selection of projects that showcase my skills and passion.
          </p>
        </div>
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full grid-cols-1 sm:grid-cols-3 sm:w-auto sm:mx-auto mb-8">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="ai">AI / Research</TabsTrigger>
            <TabsTrigger value="video">Video Editing</TabsTrigger>
          </TabsList>
          <TabsContent value="all">
            <ProjectGrid projects={[...projects.ai, ...projects.video]} />
          </TabsContent>
          <TabsContent value="ai">
             <ProjectGrid projects={projects.ai} />
          </TabsContent>
          <TabsContent value="video">
             <ProjectGrid projects={projects.video} />
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}

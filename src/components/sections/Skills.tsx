import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BrainCircuit, Video, PencilRuler, Users, Handshake, Briefcase } from "lucide-react";

const skillCategories = [
  {
    title: "Professional Skills",
    icon: <Briefcase className="h-8 w-8 text-primary" />,
    description: "Core competencies that drive success in any professional environment.",
    skills: ["Leadership", "Team Management", "Public Speaking", "Communication", "Problem-Solving"],
  },
  {
    title: "Video Editing",
    icon: <Video className="h-8 w-8 text-primary" />,
    description: "Crafting compelling narratives through visual storytelling.",
    skills: ["Adobe Premiere Pro", "After Effects", "Color Grading", "Motion Graphics", "Storyboarding"],
  },
  {
    title: "Content Creation & Writing",
    icon: <PencilRuler className="h-8 w-8 text-primary" />,
    description: "Developing engaging and effective content for various platforms.",
    skills: ["Content Strategy", "Copywriting", "Technical Writing", "Blogging", "SEO"],
  },
  {
    title: "Social Media Management",
    icon: <Users className="h-8 w-8 text-primary" />,
    description: "Building and managing online communities and brand presence.",
    skills: ["Platform Strategy", "Content Calendars", "Audience Engagement", "Analytics", "Campaigns"],
  },
  {
    title: "CSR & Nonprofit",
    icon: <Handshake className="h-8 w-8 text-primary" />,
    description: "Leading initiatives for social impact and community empowerment.",
    skills: ["Project Management", "Fundraising", "Community Outreach", "Volunteer Coordination", "Advocacy"],
  },
  {
    title: "AI & Research",
    icon: <BrainCircuit className="h-8 w-8 text-primary" />,
    description: "Exploring machine learning, deep learning, and data analysis.",
    skills: ["Python", "TensorFlow", "PyTorch", "Data Modeling", "Research Methodologies"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="bg-secondary/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            My Expertise
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            A versatile skill set at the crossroads of technology and creativity.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category) => (
            <Card key={category.title} className="flex flex-col text-center items-center transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
              <CardHeader className="items-center">
                {category.icon}
                <CardTitle className="mt-4">{category.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow flex flex-col">
                <p className="text-muted-foreground mb-4 flex-grow">{category.description}</p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {category.skills.map((skill) => (
                    <Badge key={skill} variant="secondary" className="text-sm">{skill}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
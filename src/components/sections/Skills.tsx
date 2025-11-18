import { Badge } from "@/components/ui/badge";

const skills = [
  "Leadership",
  "Team Management",
  "Teamwork",
  "Content Development",
  "Video Editing",
  "Public Speaking",
  "Programming",
  "Web Designing",
  "Microsoft Office",
  "Git",
];

export default function Skills() {
  return (
    <section id="skills" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-24">
      <div className="text-center">
        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          My Skills
        </h2>
        <div className="mt-8 flex justify-center flex-wrap gap-3">
          {skills.map((skill) => (
            <Badge key={skill} variant="secondary" className="text-lg py-2 px-4 font-medium transition-transform hover:scale-105">
              {skill}
            </Badge>
          ))}
        </div>
      </div>
    </section>
  );
}

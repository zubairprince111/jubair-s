import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const experiences = [
  {
    id: "exp1",
    company: "IUBAT IT Society",
    role: "Additional Manager",
    period: "June 2025 - Present (6 months)",
    location: "Dhaka, Bangladesh",
    description: "As the Additional Manager for Media and Publication, I support the planning and execution of the club’s communication and content strategy. My responsibilities include assisting in the creation and curation of digital content, managing social media platforms, collaborating on event promotions, and contributing to newsletters and publication materials. I work closely with the core media team to ensure brand consistency, engage our audience, and amplify the club's activities through effective storytelling and visual design."
  },
  {
    id: "exp2",
    company: "Binnash Foundation",
    role: "Co-Founder",
    period: "October 2020 - Present (5 years 2 months)",
    location: "",
    description: "The Binnash Foundation is a non-profit organization dedicated to fostering positive change and empowering communities in Bangladesh. Through its various initiatives, the foundation focuses on addressing key societal challenges, promoting education, and supporting underprivileged groups to build a sustainable and inclusive future."
  },
  {
    id: "exp3",
    company: "Anymotion Studio",
    role: "Content Developer",
    period: "August 2024 - May 2025 (10 months)",
    location: "Dhaka, Bangladesh",
    description: "Develop and manage content strategies to align with company objectives. Create high-quality, engaging content tailored to diverse audiences. Collaborate with marketing and design teams to ensure cohesive branding and messaging."
  },
  {
    id: "exp4",
    company: "M/S Mitali International",
    role: "Customer Service Executive",
    period: "December 2022 - August 2023 (9 months)",
    location: "Dhaka, Bangladesh",
    description: "Provided customer service solutions, managing client inquiries with a focus on satisfaction and efficiency."
  },
  {
    id: "exp5",
    company: "ESS Global Tech",
    role: "Customer Service Representative",
    period: "September 2022 - November 2022 (3 months)",
    location: "Dhaka, Bangladesh",
    description: "Delivered customer support to English-speaking clients, ensuring high standards of service and issue resolution."
  }
];

export default function Experience() {
  return (
    <section id="experience" className="bg-secondary/50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-24">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            My Experience
          </h2>
        </div>
        <div className="mt-12 grid gap-8">
          {experiences.map((exp) => (
            <Card key={exp.id} className="overflow-hidden">
              <CardHeader>
                <CardTitle>{exp.role} - {exp.company}</CardTitle>
                <p className="text-sm text-muted-foreground">{exp.period} {exp.location && `| ${exp.location}`}</p>
              </CardHeader>
              <CardContent>
                <CardDescription>{exp.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

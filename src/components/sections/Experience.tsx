import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const experiences = [
  {
    id: "exp1",
    company: "IUBAT IT Society",
    role: "Additional Manager",
    period: "June 2025 - Present",
    location: "Dhaka, Bangladesh",
    description: "Support the planning and execution of the club’s communication and content strategy, assist in content creation, and manage social media platforms."
  },
  {
    id: "exp3",
    company: "Anymotion Studio",
    role: "Content Developer",
    period: "August 2024 - May 2025",
    location: "Dhaka, Bangladesh",
    description: "Developed and managed content strategies, created high-quality content, and collaborated with marketing and design teams."
  },
  {
    id: "exp2",
    company: "Binnash Foundation",
    role: "Co-Founder",
    period: "October 2020 - Present",
    location: "Bangladesh",
    description: "Dedicated to fostering positive change and empowering communities. Focus on addressing societal challenges, promoting education, and supporting underprivileged groups."
  },
  {
    id: "exp4",
    company: "M/S Mitali International",
    role: "Customer Service Executive",
    period: "December 2022 - August 2023",
    location: "Dhaka, Bangladesh",
    description: "Provided customer service solutions and managed client inquiries with a focus on satisfaction and efficiency."
  },
  {
    id: "exp5",
    company: "ESS Global Tech",
    role: "Customer Service Representative",
    period: "September 2022 - November 2022",
    location: "Dhaka, Bangladesh",
    description: "Delivered customer support to English-speaking clients, ensuring high standards of service and issue resolution."
  },
  {
    id: "exp6",
    company: "Neways International Company Limited",
    role: "Social Media Manager",
    period: "June 2022 - August 2022",
    location: "Dhaka, Bangladesh",
    description: "Managed all company social media accounts, focusing on engagement and brand consistency. Developed and executed content strategies to enhance brand presence online."
  },
  {
    id: "exp7",
    company: "Neways International Company Limited",
    role: "Creative Content Writer/Creator",
    period: "March 2022 - May 2022",
    location: "Dhaka, Bangladesh",
    description: "Conceptualized and created engaging content for company social media channels. Collaborated with marketing and design teams to align content with broader campaigns."
  }
];

export default function Experience() {
  return (
    <section id="experience" className="bg-secondary/5">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Work Experience
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            My professional journey and key contributions.
          </p>
        </div>
        <div className="relative">
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5 bg-border hidden md:block" aria-hidden="true"></div>
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div key={exp.id} className="grid md:grid-cols-2 gap-0 items-start">
                <div className={`flex flex-col ${index % 2 === 0 ? 'md:order-1 md:items-end md:text-right pr-8' : 'md:order-2 md:items-start pl-8'}`}>
                  <p className="font-semibold text-primary">{exp.period}</p>
                  <p className="text-muted-foreground">{exp.location}</p>
                </div>
                <div className={`relative ${index % 2 === 0 ? 'md:order-2' : 'md:order-1'}`}>
                  <div 
                    className="hidden md:block absolute top-1.5 w-3 h-3 bg-primary rounded-full left-1/2 -translate-x-1/2" 
                    aria-hidden="true" 
                  ></div>
                  <Card className="overflow-hidden">
                    <CardHeader>
                      <CardTitle>{exp.role} - {exp.company}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription>{exp.description}</CardDescription>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

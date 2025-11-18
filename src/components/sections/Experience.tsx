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
    <section id="experience" className="py-20 lg:py-32 bg-background">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Work Experience
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            My professional journey and key contributions.
          </p>
        </div>
        <div className="relative">
          <div className="absolute left-1/2 -translate-x-1/2 w-0.5 h-full bg-border" aria-hidden="true"></div>
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={exp.id}
                className={`relative flex items-start ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              >
                <div className="flex-1 md:max-w-md">
                  <div className={`text-center ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'} `}>
                    <h3 className="text-xl font-bold text-foreground">{exp.role}</h3>
                    <p className="font-semibold text-primary">{exp.company}</p>
                    <div className={`mt-2 ${index % 2 === 0 ? 'md:mr-10' : 'md:ml-10'}`}>
                      <p className="text-sm text-muted-foreground">{exp.period}</p>
                      <p className="text-sm text-muted-foreground">{exp.location}</p>
                    </div>
                  </div>
                </div>
                <div className={`hidden md:block mx-8`}>
                </div>
                <div className="flex-1 md:max-w-md">
                  <div className={`p-6 rounded-lg border bg-card shadow-sm ${index % 2 === 0 ? 'md:ml-0' : 'md:mr-0'}`}>
                    <p className="text-sm text-card-foreground/80">{exp.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

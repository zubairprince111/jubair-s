import { CheckCircle } from 'lucide-react';

const highlights = [
  "Co-Founder of the Binnash Foundation, driving social change.",
  "Skilled in content creation, from video editing to social media management.",
  "Experienced in customer-facing roles, enhancing communication and sales skills.",
  "Pursuing a B.Sc. in Computer Science and Engineering to build a strong technical foundation."
];

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-32">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            About Me
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            A Glimpse Into My Journey and Aspirations
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-lg text-foreground/80">
            <p>
              I’m Abdullah Al Jubair Prince, a tech-enthusiast with a strong foundation in Computer Science and Engineering and hands-on experience in content development, customer service and digital media. With a background in storytelling, video editing, public speaking and programming, I thrive at the intersection of creativity and technology.
            </p>
            <p>
              My goal is to delve deep into AI research, applying my diverse skill set to solve complex problems and innovate. I’m open to opportunities in tech, media, and innovation where I can continue to grow and add value.
            </p>
          </div>
          <div className="space-y-4">
            <h3 className="text-2xl font-semibold text-foreground">Key Highlights</h3>
            <ul className="space-y-3">
              {highlights.map((highlight, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1 mr-3" />
                  <span className="text-foreground/90">{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

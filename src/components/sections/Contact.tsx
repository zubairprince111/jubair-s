import { Button } from "@/components/ui/button";
import { Github, Linkedin, Twitter } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-24">
      <div className="text-center">
        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Get in touch
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">
          Let’s connect if you’re looking for someone who combines technical skill with a creative mindset!
        </p>
        <div className="mt-8">
          <Button size="lg" asChild>
            <a href="mailto:aa.jubairprince@gmail.com">aa.jubairprince@gmail.com</a>
          </Button>
        </div>
        <div className="mt-8 flex justify-center space-x-4">
          <Button variant="ghost" size="icon" asChild>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <Github className="h-6 w-6" />
            </a>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <a href="https://www.linkedin.com/in/aajubairprincee" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <Linkedin className="h-6 w-6" />
            </a>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
              <Twitter className="h-6 w-6" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}

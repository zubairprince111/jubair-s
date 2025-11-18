import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Hero() {
  const profileImage = PlaceHolderImages.find(p => p.id === 'profile');

  return (
    <section id="home" className="relative overflow-hidden bg-background py-24 sm:py-32 lg:py-40">
       <div className="absolute inset-0 -z-10 bg-dot-slate-300 [mask-image:radial-gradient(100%_100%_at_top_right,white,transparent)]"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="flex justify-center lg:order-last">
            {profileImage && (
              <div className="relative">
                <div className="absolute -inset-2 bg-gradient-to-r from-primary to-secondary rounded-full blur-xl opacity-50"></div>
                <Image
                  src={profileImage.imageUrl}
                  alt={profileImage.description}
                  data-ai-hint={profileImage.imageHint}
                  width={320}
                  height={320}
                  className="relative rounded-full object-cover border-4 border-card shadow-2xl"
                  priority
                />
              </div>
            )}
          </div>
          <div className="text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tighter text-foreground">
              Abdullah Al Jubair Prince
            </h1>
            <p className="mt-4 text-lg font-medium text-primary">
              AI Researcher | Video Editor | Content Developer | Social Media Manager | Content Writer | CSR | Co-Founder at Binnash Foundation
            </p>
            <p className="mt-6 max-w-2xl mx-auto lg:mx-0 text-lg text-foreground/80">
              A tech-enthusiast at the intersection of creativity and technology, passionate about leveraging AI and digital media to create impactful solutions and tell compelling stories.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Button size="lg" asChild>
                <Link href="#portfolio">View Portfolio</Link>
              </Button>
              <Button size="lg" variant="secondary" asChild>
                <Link href="#contact">Contact Me</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

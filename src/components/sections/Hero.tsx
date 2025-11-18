import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';

export default function Hero() {
  const profileImage = PlaceHolderImages.find(p => p.id === 'profile');

  return (
    <section id="home" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="flex justify-center md:justify-start">
          {profileImage && (
            <Image
              src={profileImage.imageUrl}
              alt={profileImage.description}
              data-ai-hint={profileImage.imageHint}
              width={300}
              height={300}
              className="rounded-full object-cover border-4 border-primary/20 shadow-lg"
              priority
            />
          )}
        </div>
        <div className="text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
            Abdullah Al Jubair Prince
          </h1>
          <p className="mt-3 text-xl text-muted-foreground">
            Full Stack Software Engineer
          </p>
          <p className="mt-6 text-lg text-foreground/80">
            I am a skilled full-stack software engineer with expertise in front-end and back-end development. With experience in various programming languages and frameworks, I build robust and scalable web applications. My goal is to create efficient and user-friendly solutions that solve real-world problems.
          </p>
        </div>
      </div>
    </section>
  );
}

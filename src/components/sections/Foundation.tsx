import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import Link from "next/link";

export default function Foundation() {
  const foundationImage = PlaceHolderImages.find(p => p.id === 'binnash-logo');
  return (
    <section id="foundation" className="bg-primary/5">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="grid md:grid-cols-3 gap-8 items-center text-center md:text-left">
          <div className="flex justify-center md:justify-start">
             {foundationImage && (
                <Image 
                  src={foundationImage.imageUrl} 
                  alt={foundationImage.description} 
                  data-ai-hint={foundationImage.imageHint}
                  width={150} 
                  height={150} 
                  className="rounded-full" 
                />
             )}
          </div>
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Binnash Foundation
            </h2>
            <p className="mt-4 text-lg text-foreground/80">
              A non-profit organization co-founded by myself, dedicated to fostering positive change and empowering communities in Bangladesh through education, support, and sustainable initiatives.
            </p>
            <div className="mt-6">
              <Button asChild variant="secondary">
                <Link href="https://www.facebook.com/binnashfoundation/" target="_blank" rel="noopener noreferrer">Learn More</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

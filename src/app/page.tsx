import Header from '@/components/sections/Header';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Skills from '@/components/sections/Skills';
import Portfolio from '@/components/sections/Portfolio';
import Experience from '@/components/sections/Experience';
import Education from '@/components/sections/Education';
import Foundation from '@/components/sections/Foundation';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        <Hero />
        <About />
        <Skills />
        <Portfolio />
        <Experience />
        <Education />
        <Foundation />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

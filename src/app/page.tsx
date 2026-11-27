import { Contact } from '@/components/home/Contact';
import { Experience } from '@/components/home/Experience';
import { Hero } from '@/components/home/Hero';
import { HowIWork } from '@/components/home/HowIWork';
import { Projects } from '@/components/home/Projects';
import { Research } from '@/components/home/Research';

// The section order is fixed by the brand. Education and achievements joins between Research
// and Contact once its mockup update lands.
export default function Home() {
  return (
    <>
      <Hero />
      <Projects />
      <Experience />
      <HowIWork />
      <Research />
      <Contact />
    </>
  );
}

import { Hero } from './Hero';
import { Features } from './Features';
import { Stats } from './Stats';
import { Destinations } from './Destinations';
import { Tours } from './Tours';
import { Testimonials } from './Testimonials';
import { Contact } from './Contact';
import { Newsletter } from './Newsletter';

export function Home() {
  return (
    <>
      <Hero />
      <Features />
      <Stats />
      <Destinations />
      <Tours />
      <Testimonials />
      <Contact />
      <Newsletter />
    </>
  );
}
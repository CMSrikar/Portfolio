import { Navbar } from '@/components/navbar';
import { Hero } from '@/components/sections/hero';
import { About } from '@/components/sections/about';
import { Skills } from '@/components/sections/skills';
import { Experience } from '@/components/sections/experience';
import { Projects } from '@/components/sections/projects';
import { GitHubStats } from '@/components/sections/github-stats';
import { Achievements } from '@/components/sections/achievements';
import { ProfilesEducation } from '@/components/sections/profiles-education';
import { Contact } from '@/components/sections/contact';
import { Footer } from '@/components/footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <GitHubStats />
        <Achievements />
        <ProfilesEducation />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

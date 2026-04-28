import { getGitHubRepos } from '@/lib/github';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Projects } from '@/components/Projects';
import { Philosophy } from '@/components/Philosophy';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';

export default async function Home() {
  const repos = await getGitHubRepos();

  return (
    <main className="relative w-full flex flex-col items-center">
      <Hero />
      <About />
      <Philosophy />
      <Projects repos={repos} />
      <Contact />
      <Footer />
    </main>
  );
}

import Navbar from '@/components/Navbar';
import PageGlow from '@/components/PageGlow';
import Hero from '@/components/Hero';
import Stack from '@/components/Stack';
import Projects from '@/components/Projects';
import Volunteering from '@/components/Volunteering';
import Education from '@/components/Education';
import Subjects from '@/components/Subjects';
import Hobbies from '@/components/Hobbies';
import Plans from '@/components/Plans';
import Footer from '@/components/Footer';
import { LangProvider } from '@/i18n';

function Page() {
  return (
    <div className="min-h-screen overflow-x-clip">
      <PageGlow />
      <Navbar />
      <main>
        <Hero />
        <Stack />
        <Projects />
        <Volunteering />
        <Education />
        <Subjects />
        <Hobbies />
        <Plans />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <LangProvider>
      <Page />
    </LangProvider>
  );
}

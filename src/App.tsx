import { Header } from './components/Header';
import { AboutSection } from './components/AboutSection';
import { ExperienceSection } from './components/ExperienceSection';
import { StackSection } from './components/StackSection';
import { ProjectsSection } from './components/ProjectSection';
import { Footer } from './components/Foorter';
import { FloatingButton } from './components/FloatingButton';

function App() {
  return (
    <div className="relative bg-slate-900 font-sans leading-relaxed text-slate-400 antialiased selection:bg-green-300 selection:text-green-900">
      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(600px_at_0px_0px,rgba(34,197,94,0.15),transparent_80%)]"></div>
      <div className="relative mx-auto min-h-screen max-w-screen-xl px-6 py-12 md:px-12 md:py-0">
        <a
          href="#about"
          className="absolute left-0 top-0 block -translate-x-full rounded bg-gradient-to-br from-teal-400 via-blue-500 to-purple-600 px-4 py-3 text-sm font-bold uppercase tracking-widest text-white focus-visible:translate-x-0"
        >
          Pular para o conteúdo
        </a>
        <div className="md:flex md:justify-between md:gap-4">
          <Header />
          <main id="content" className="pt-24 md:w-[52%] md:pb-24">
            <AboutSection />
            <ExperienceSection />
            <StackSection />
            <ProjectsSection />
            <Footer />
          </main>
          <FloatingButton />
        </div>
      </div>
    </div>
  );
}

export default App;

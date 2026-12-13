import { AppProvider } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { KeyMetrics } from './components/KeyMetrics';
import { ResearchInterests } from './components/ResearchInterests';
import { CareerTimeline } from './components/CareerTimeline';
import { Publications } from './components/Publications';
import { Projects } from './components/Projects';
import { Teaching } from './components/Teaching';
import { ServiceAndSkills } from './components/ServiceAndSkills';
import { Footer } from './components/Footer';

export function App() {
  return (
    <AppProvider>
      <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900 dark:bg-[#0B111E] dark:text-slate-100 transition-colors duration-300">
        <Navbar />
        <main className="flex-1">
          <Hero />
          <KeyMetrics />
          <ResearchInterests />
          <CareerTimeline />
          <Publications />
          <Projects />
          <Teaching />
          <ServiceAndSkills />
        </main>
        <Footer />
      </div>
    </AppProvider>
  );
}

export default App;

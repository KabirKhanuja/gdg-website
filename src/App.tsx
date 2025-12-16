import { Hero } from './components/Hero';
import { About } from './components/About';
import { VisionMission } from './components/VisionMission';
import { UpcomingEvents } from './components/UpcomingEvents';
import { PastEvents } from './components/PastEvents';
import { Projects } from './components/Projects';
import { Team } from './components/Team';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Starfield background effect */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-1 h-1 bg-white rounded-full top-[10%] left-[20%] animate-pulse" style={{ boxShadow: '0 0 2px 1px rgba(255,255,255,0.5)' }}></div>
        <div className="absolute w-1 h-1 bg-white rounded-full top-[25%] left-[80%] animate-pulse" style={{ boxShadow: '0 0 2px 1px rgba(255,255,255,0.5)', animationDelay: '0.5s' }}></div>
        <div className="absolute w-1 h-1 bg-white rounded-full top-[60%] left-[15%] animate-pulse" style={{ boxShadow: '0 0 2px 1px rgba(255,255,255,0.5)', animationDelay: '1s' }}></div>
        <div className="absolute w-1 h-1 bg-white rounded-full top-[80%] left-[70%] animate-pulse" style={{ boxShadow: '0 0 2px 1px rgba(255,255,255,0.5)', animationDelay: '1.5s' }}></div>
        <div className="absolute w-1 h-1 bg-white rounded-full top-[40%] left-[50%] animate-pulse" style={{ boxShadow: '0 0 2px 1px rgba(255,255,255,0.5)', animationDelay: '0.8s' }}></div>
        <div className="absolute w-0.5 h-0.5 bg-white rounded-full top-[15%] left-[35%] animate-pulse" style={{ boxShadow: '0 0 1px 0.5px rgba(255,255,255,0.3)', animationDelay: '0.3s' }}></div>
        <div className="absolute w-0.5 h-0.5 bg-white rounded-full top-[70%] left-[85%] animate-pulse" style={{ boxShadow: '0 0 1px 0.5px rgba(255,255,255,0.3)', animationDelay: '1.2s' }}></div>
        <div className="absolute w-0.5 h-0.5 bg-white rounded-full top-[90%] left-[25%] animate-pulse" style={{ boxShadow: '0 0 1px 0.5px rgba(255,255,255,0.3)', animationDelay: '0.7s' }}></div>
      </div>

      <div className="relative z-10">
        <Hero />
        <About />
        <VisionMission />
        <UpcomingEvents />
        <PastEvents />
        <Projects />
        <Team />
        <Footer />
      </div>
    </div>
  );
}

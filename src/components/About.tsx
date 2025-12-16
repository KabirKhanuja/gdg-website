import { ImageWithFallback } from './figma/ImageWithFallback';
import { Users, Rocket, Terminal } from 'lucide-react';

export function About() {
  return (
    <section id="about" className="px-4 md:px-8 py-20 relative">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white border-8 border-black p-4 mb-8 inline-block">
          <h2 className="text-black uppercase tracking-tight">About GDG VIT Pune</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Image Card */}
          <div className="bg-white border-8 border-black overflow-hidden relative group">
            <div className="absolute top-4 left-4 w-3 h-3 bg-black rounded-full z-10" style={{ boxShadow: '0 0 15px 3px rgba(0,0,0,0.8)' }}></div>
            <ImageWithFallback 
              src="https://images.unsplash.com/photo-1582138825658-fb952c08b282?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXZlbG9wZXIlMjB0ZWFtJTIwd29ya3NwYWNlfGVufDF8fHx8MTc2NTgyMzAyMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Developer Team"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content Card */}
          <div className="bg-white border-8 border-black p-8 flex flex-col justify-center relative">
            <div className="absolute -top-3 -right-3 w-6 h-6 bg-white rounded-full" style={{ boxShadow: '0 0 15px 4px rgba(255,255,255,0.7)' }}></div>
            
            <p className="text-black mb-6">
              Google Developer Groups VIT Pune is a student-driven community dedicated to fostering 
              technological excellence and innovation. We are a constellation of passionate developers, 
              designers, and tech enthusiasts exploring the universe of modern technology.
            </p>
            
            <p className="text-black mb-8">
              Through workshops, hackathons, and collaborative projects, we create a launchpad for 
              students to elevate their technical skills and build solutions that matter.
            </p>

            <div className="grid grid-cols-3 gap-4">
              <div className="border-4 border-black p-4 text-center">
                <Users className="w-8 h-8 text-black mx-auto mb-2" strokeWidth={3} />
                <div className="uppercase tracking-tight">500+</div>
                <div className="text-sm uppercase">Members</div>
              </div>
              <div className="border-4 border-black p-4 text-center">
                <Rocket className="w-8 h-8 text-black mx-auto mb-2" strokeWidth={3} />
                <div className="uppercase tracking-tight">50+</div>
                <div className="text-sm uppercase">Events</div>
              </div>
              <div className="border-4 border-black p-4 text-center">
                <Terminal className="w-8 h-8 text-black mx-auto mb-2" strokeWidth={3} />
                <div className="uppercase tracking-tight">30+</div>
                <div className="text-sm uppercase">Projects</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

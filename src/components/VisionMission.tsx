import { Target, Eye, Zap } from 'lucide-react';

export function VisionMission() {
  return (
    <section id="vision-mission" className="px-4 md:px-8 py-20 relative">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white border-8 border-black p-4 mb-8 inline-block">
          <h2 className="text-black uppercase tracking-tight">Vision & Mission</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Vision Card */}
          <div className="bg-white border-8 border-black p-8 relative">
            <div className="absolute -top-3 -left-3 w-6 h-6 bg-white rounded-full" style={{ boxShadow: '0 0 20px 5px rgba(255,255,255,0.8)' }}></div>
            
            <div className="bg-black border-4 border-black p-4 inline-block mb-6">
              <Eye className="w-10 h-10 text-white" strokeWidth={3} />
            </div>

            <h3 className="text-black uppercase tracking-tight mb-4">Our Vision</h3>
            
            <p className="text-black mb-4">
              To create a thriving ecosystem where students transcend traditional learning boundaries 
              and explore the infinite possibilities of technology—building the future, one line of code at a time.
            </p>

            <div className="border-4 border-black p-4 bg-black mt-6">
              <p className="text-white uppercase tracking-wide">
                "Navigate the galaxy of tech innovation"
              </p>
            </div>
          </div>

          {/* Mission Card */}
          <div className="bg-black border-8 border-white p-8 relative">
            <div className="absolute -top-3 -right-3 w-6 h-6 bg-white rounded-full" style={{ boxShadow: '0 0 20px 5px rgba(255,255,255,0.8)' }}></div>
            
            <div className="bg-white border-4 border-white p-4 inline-block mb-6">
              <Target className="w-10 h-10 text-black" strokeWidth={3} />
            </div>

            <h3 className="text-white uppercase tracking-tight mb-4">Our Mission</h3>
            
            <p className="text-white mb-6">
              We are committed to:
            </p>

            <div className="space-y-4">
              <div className="border-4 border-white p-4 flex items-start gap-4">
                <Zap className="w-6 h-6 text-white flex-shrink-0 mt-1" strokeWidth={3} />
                <div>
                  <div className="text-white uppercase tracking-wide mb-2">Empower Developers</div>
                  <p className="text-white text-sm">
                    Provide resources, mentorship, and platforms for skill development
                  </p>
                </div>
              </div>

              <div className="border-4 border-white p-4 flex items-start gap-4">
                <Zap className="w-6 h-6 text-white flex-shrink-0 mt-1" strokeWidth={3} />
                <div>
                  <div className="text-white uppercase tracking-wide mb-2">Foster Innovation</div>
                  <p className="text-white text-sm">
                    Encourage creative problem-solving through hackathons and projects
                  </p>
                </div>
              </div>

              <div className="border-4 border-white p-4 flex items-start gap-4">
                <Zap className="w-6 h-6 text-white flex-shrink-0 mt-1" strokeWidth={3} />
                <div>
                  <div className="text-white uppercase tracking-wide mb-2">Build Community</div>
                  <p className="text-white text-sm">
                    Create a collaborative space for knowledge sharing and networking
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

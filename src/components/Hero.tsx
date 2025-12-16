import { Code2, Sparkles, ArrowDown } from 'lucide-react';

export function Hero() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 md:px-8 py-20 relative">
      <div className="max-w-6xl w-full">
        {/* Main Hero Card */}
        <div className="bg-white border-8 border-black p-8 md:p-16 relative">
          {/* Glow accent corners */}
          <div className="absolute -top-2 -left-2 w-4 h-4 bg-white rounded-full" style={{ boxShadow: '0 0 20px 5px rgba(255,255,255,0.8)' }}></div>
          <div className="absolute -top-2 -right-2 w-4 h-4 bg-white rounded-full" style={{ boxShadow: '0 0 20px 5px rgba(255,255,255,0.8)' }}></div>
          <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-white rounded-full" style={{ boxShadow: '0 0 20px 5px rgba(255,255,255,0.8)' }}></div>
          <div className="absolute -bottom-2 -right-2 w-4 h-4 bg-white rounded-full" style={{ boxShadow: '0 0 20px 5px rgba(255,255,255,0.8)' }}></div>

          <div className="flex items-center gap-4 mb-8">
            <div className="bg-black border-4 border-black p-4">
              <Code2 className="w-12 h-12 text-white" strokeWidth={3} />
            </div>
            <div className="bg-black border-4 border-black p-3">
              <Sparkles className="w-8 h-8 text-white" strokeWidth={3} />
            </div>
          </div>

          <h1 className="text-black mb-6 uppercase tracking-tight">
            GDG VIT Pune
          </h1>
          
          <div className="bg-black border-4 border-black p-6 mb-8 inline-block">
            <p className="text-white uppercase tracking-wider">
              Developer Community • Tech Innovation • Student-Led
            </p>
          </div>

          <p className="text-black max-w-3xl mb-12">
            A galaxy of developers, innovators, and tech enthusiasts pushing the boundaries of technology. 
            We build, we learn, we grow—together in the infinite expanse of code and creativity.
          </p>

          <div className="flex flex-wrap gap-4">
            <button className="bg-black text-white border-4 border-black px-8 py-4 uppercase tracking-wider hover:bg-white hover:text-black transition-colors">
              Join the Mission
            </button>
            <button className="bg-white text-black border-4 border-black px-8 py-4 uppercase tracking-wider hover:bg-black hover:text-white transition-colors">
              Explore Projects
            </button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="flex justify-center mt-12">
          <div className="bg-white border-4 border-white p-3 animate-bounce">
            <ArrowDown className="w-6 h-6 text-black" strokeWidth={3} />
          </div>
        </div>
      </div>
    </section>
  );
}

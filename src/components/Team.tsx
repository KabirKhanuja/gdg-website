import { Linkedin, Github, Mail, Star } from 'lucide-react';

interface TeamMember {
  id: number;
  name: string;
  role: string;
  department: string;
  specialty: string;
  github: string;
  linkedin: string;
  featured?: boolean;
}

const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: "Aditya Sharma",
    role: "Lead",
    department: "Computer Engineering",
    specialty: "Full-Stack Development",
    github: "#",
    linkedin: "#",
    featured: true
  },
  {
    id: 2,
    name: "Priya Deshmukh",
    role: "Co-Lead",
    department: "Computer Engineering",
    specialty: "Cloud & DevOps",
    github: "#",
    linkedin: "#",
    featured: true
  },
  {
    id: 3,
    name: "Rahul Patil",
    role: "Technical Head",
    department: "Information Technology",
    specialty: "AI/ML",
    github: "#",
    linkedin: "#"
  },
  {
    id: 4,
    name: "Sneha Kulkarni",
    role: "Event Manager",
    department: "Computer Engineering",
    specialty: "Android Development",
    github: "#",
    linkedin: "#"
  },
  {
    id: 5,
    name: "Arjun Mehta",
    role: "Design Head",
    department: "Electronics Engineering",
    specialty: "UI/UX & Frontend",
    github: "#",
    linkedin: "#"
  },
  {
    id: 6,
    name: "Ishita Joshi",
    role: "Content Lead",
    department: "Computer Engineering",
    specialty: "Technical Writing",
    github: "#",
    linkedin: "#"
  },
  {
    id: 7,
    name: "Vikram Rao",
    role: "Community Manager",
    department: "Information Technology",
    specialty: "Open Source",
    github: "#",
    linkedin: "#"
  },
  {
    id: 8,
    name: "Ananya Singh",
    role: "Workshop Coordinator",
    department: "Computer Engineering",
    specialty: "Web3 & Blockchain",
    github: "#",
    linkedin: "#"
  }
];

export function Team() {
  return (
    <section id="team" className="px-4 md:px-8 py-20 relative bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="bg-black border-8 border-black p-4 inline-block relative">
            <div className="absolute -top-2 -left-2 w-4 h-4 bg-black rounded-full" style={{ boxShadow: '0 0 20px 5px rgba(0,0,0,0.8)' }}></div>
            <h2 className="text-white uppercase tracking-tight">Our Team</h2>
          </div>
          <div className="bg-white border-4 border-black px-6 py-3">
            <p className="text-black uppercase tracking-wider">Mission Control</p>
          </div>
        </div>

        {/* Featured Leadership */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {teamMembers.filter(member => member.featured).map((member) => (
            <div 
              key={member.id} 
              className="bg-black border-8 border-black p-8 relative group hover:translate-x-1 hover:translate-y-1 transition-transform"
            >
              <div className="absolute -top-3 -right-3 w-6 h-6 bg-white rounded-full" style={{ boxShadow: '0 0 20px 5px rgba(255,255,255,0.8)' }}></div>
              
              <div className="flex items-start justify-between mb-4">
                <div className="bg-white border-4 border-white p-3">
                  <Star className="w-8 h-8 text-black" strokeWidth={3} />
                </div>
              </div>

              <h3 className="text-white uppercase tracking-tight mb-2">{member.name}</h3>
              
              <div className="bg-white border-4 border-white px-4 py-2 inline-block mb-4">
                <span className="text-black uppercase tracking-wider">{member.role}</span>
              </div>

              <div className="space-y-3 mb-6">
                <div className="border-4 border-white p-3">
                  <p className="text-white uppercase tracking-wide">{member.department}</p>
                </div>
                <div className="border-4 border-white p-3">
                  <p className="text-white uppercase tracking-wide">Specialty: {member.specialty}</p>
                </div>
              </div>

              <div className="flex gap-3">
                <button className="flex-1 bg-white text-black border-4 border-white px-4 py-3 uppercase tracking-wider hover:bg-black hover:text-white transition-colors flex items-center justify-center gap-2">
                  <Github className="w-5 h-5" strokeWidth={3} />
                  Github
                </button>
                <button className="flex-1 bg-white text-black border-4 border-white px-4 py-3 uppercase tracking-wider hover:bg-black hover:text-white transition-colors flex items-center justify-center gap-2">
                  <Linkedin className="w-5 h-5" strokeWidth={3} />
                  LinkedIn
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Core Team Grid */}
        <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
          {teamMembers.filter(member => !member.featured).map((member, index) => (
            <div 
              key={member.id} 
              className="bg-white border-8 border-black p-6 relative group hover:translate-x-1 hover:translate-y-1 transition-transform"
            >
              {index === 0 && (
                <div className="absolute -top-2 -right-2 w-4 h-4 bg-black rounded-full" style={{ boxShadow: '0 0 15px 4px rgba(0,0,0,0.7)' }}></div>
              )}

              <div className="mb-4">
                <div className="bg-black border-4 border-black w-16 h-16 flex items-center justify-center mb-4">
                  <span className="text-white uppercase tracking-tight">{member.name.split(' ').map(n => n[0]).join('')}</span>
                </div>
              </div>

              <h3 className="text-black uppercase tracking-tight mb-2">{member.name}</h3>
              
              <div className="border-4 border-black px-3 py-1 inline-block mb-3">
                <span className="text-black uppercase tracking-wide text-sm">{member.role}</span>
              </div>

              <p className="text-black text-sm mb-3">{member.department}</p>
              
              <div className="border-4 border-black p-2 mb-4">
                <p className="text-black text-sm uppercase tracking-wide">{member.specialty}</p>
              </div>

              <div className="flex gap-2">
                <button className="flex-1 bg-black text-white border-4 border-black p-2 hover:bg-white hover:text-black transition-colors flex items-center justify-center">
                  <Github className="w-4 h-4" strokeWidth={3} />
                </button>
                <button className="flex-1 bg-black text-white border-4 border-black p-2 hover:bg-white hover:text-black transition-colors flex items-center justify-center">
                  <Linkedin className="w-4 h-4" strokeWidth={3} />
                </button>
                <button className="flex-1 bg-black text-white border-4 border-black p-2 hover:bg-white hover:text-black transition-colors flex items-center justify-center">
                  <Mail className="w-4 h-4" strokeWidth={3} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

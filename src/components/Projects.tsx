import { ImageWithFallback } from './figma/ImageWithFallback';
import { Github, ExternalLink, Star, Code2 } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  description: string;
  tech: string[];
  stars: number;
  status: string;
  imageUrl: string;
  githubUrl: string;
  liveUrl?: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "EduSync Platform",
    description: "Real-time collaborative learning platform with video conferencing, whiteboard, and resource sharing capabilities.",
    tech: ["React", "Node.js", "WebRTC", "MongoDB"],
    stars: 145,
    status: "Active",
    imageUrl: "https://images.unsplash.com/photo-1754039985001-ccafee437736?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwcHJvamVjdCUyMGNvZGluZ3xlbnwxfHx8fDE3NjU4MjMwMjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    githubUrl: "#",
    liveUrl: "#"
  },
  {
    id: 2,
    title: "CampusConnect",
    description: "Mobile app connecting students for events, study groups, and campus activities with real-time notifications.",
    tech: ["Flutter", "Firebase", "Cloud Functions"],
    stars: 98,
    status: "Active",
    imageUrl: "https://images.unsplash.com/photo-1582138825658-fb952c08b282?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXZlbG9wZXIlMjB0ZWFtJTIwd29ya3NwYWNlfGVufDF8fHx8MTc2NTgyMzAyMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    githubUrl: "#"
  },
  {
    id: 3,
    title: "CodeQuest",
    description: "Gamified coding challenge platform with leaderboards, skill trees, and peer-to-peer code reviews.",
    tech: ["Next.js", "PostgreSQL", "Prisma", "Docker"],
    stars: 203,
    status: "Active",
    imageUrl: "https://images.unsplash.com/photo-1754039985001-ccafee437736?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwcHJvamVjdCUyMGNvZGluZ3xlbnwxfHx8fDE3NjU4MjMwMjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    githubUrl: "#",
    liveUrl: "#"
  },
  {
    id: 4,
    title: "AI Resume Builder",
    description: "Smart resume builder using AI to optimize content for ATS systems and generate personalized recommendations.",
    tech: ["Python", "TensorFlow", "FastAPI", "Vue.js"],
    stars: 167,
    status: "Beta",
    imageUrl: "https://images.unsplash.com/photo-1699962700166-be0200d7bf97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25mZXJlbmNlJTIwdGVjaCUyMGV2ZW50fGVufDF8fHx8MTc2NTgyMzAyM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    githubUrl: "#"
  },
  {
    id: 5,
    title: "DevOps Dashboard",
    description: "Centralized monitoring dashboard for CI/CD pipelines, infrastructure metrics, and deployment tracking.",
    tech: ["React", "Grafana", "Kubernetes", "Prometheus"],
    stars: 89,
    status: "Active",
    imageUrl: "https://images.unsplash.com/photo-1754039985001-ccafee437736?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwcHJvamVjdCUyMGNvZGluZ3xlbnwxfHx8fDE3NjU4MjMwMjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    githubUrl: "#",
    liveUrl: "#"
  },
  {
    id: 6,
    title: "BlockChain Ledger",
    description: "Decentralized transaction ledger with smart contract integration for secure peer-to-peer transactions.",
    tech: ["Solidity", "Ethereum", "Web3.js", "React"],
    stars: 124,
    status: "Development",
    imageUrl: "https://images.unsplash.com/photo-1582138825658-fb952c08b282?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXZlbG9wZXIlMjB0ZWFtJTIwd29ya3NwYWNlfGVufDF8fHx8MTc2NTgyMzAyMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    githubUrl: "#"
  }
];

export function Projects() {
  return (
    <section id="projects" className="px-4 md:px-8 py-20 relative">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="bg-white border-8 border-black p-4 inline-block relative">
            <div className="absolute -top-2 -right-2 w-4 h-4 bg-white rounded-full" style={{ boxShadow: '0 0 20px 5px rgba(255,255,255,0.8)' }}></div>
            <h2 className="text-black uppercase tracking-tight">Projects</h2>
          </div>
          <div className="bg-black border-4 border-white px-6 py-3">
            <p className="text-white uppercase tracking-wider">Tech Constellation</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div 
              key={project.id} 
              className="bg-white border-8 border-black flex flex-col relative group hover:translate-x-1 hover:translate-y-1 transition-transform"
            >
              {/* Featured project glow */}
              {index === 2 && (
                <div className="absolute -bottom-2 -right-2 w-4 h-4 bg-white rounded-full z-10" style={{ boxShadow: '0 0 20px 5px rgba(255,255,255,0.8)' }}></div>
              )}

              <div className="h-40 overflow-hidden border-b-8 border-black relative">
                <ImageWithFallback 
                  src={project.imageUrl}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 right-3 bg-black border-4 border-black px-3 py-1">
                  <span className="text-white uppercase tracking-wide">{project.status}</span>
                </div>
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-black uppercase tracking-tight">{project.title}</h3>
                  <Code2 className="w-5 h-5 text-black flex-shrink-0" strokeWidth={3} />
                </div>

                <p className="text-black mb-4 flex-grow">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech) => (
                    <div key={tech} className="border-4 border-black px-3 py-1">
                      <span className="text-black uppercase tracking-wide text-sm">{tech}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-3 mb-4 border-4 border-black p-3">
                  <Star className="w-5 h-5 text-black" strokeWidth={3} />
                  <span className="text-black uppercase tracking-wide">{project.stars} Stars</span>
                </div>

                <div className="flex gap-3">
                  <button className="flex-1 bg-black text-white border-4 border-black px-4 py-2 uppercase tracking-wider hover:bg-white hover:text-black transition-colors flex items-center justify-center gap-2">
                    <Github className="w-4 h-4" strokeWidth={3} />
                    Code
                  </button>
                  {project.liveUrl && (
                    <button className="flex-1 bg-white text-black border-4 border-black px-4 py-2 uppercase tracking-wider hover:bg-black hover:text-white transition-colors flex items-center justify-center gap-2">
                      <ExternalLink className="w-4 h-4" strokeWidth={3} />
                      Live
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

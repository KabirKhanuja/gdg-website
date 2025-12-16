import { ImageWithFallback } from './figma/ImageWithFallback';
import { Calendar, Users, Award } from 'lucide-react';

interface PastEvent {
  id: number;
  title: string;
  date: string;
  attendees: number;
  highlights: string;
  imageUrl: string;
}

const pastEvents: PastEvent[] = [
  {
    id: 1,
    title: "DevFest 2025",
    date: "Nov 15, 2025",
    attendees: 300,
    highlights: "Keynote speakers, 12 tech talks, networking sessions",
    imageUrl: "https://images.unsplash.com/photo-1699962700166-be0200d7bf97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25mZXJlbmNlJTIwdGVjaCUyMGV2ZW50fGVufDF8fHx8MTc2NTgyMzAyM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    id: 2,
    title: "Android Study Jams",
    date: "Oct 8, 2025",
    attendees: 180,
    highlights: "30-day learning program, 50+ apps built, certification",
    imageUrl: "https://images.unsplash.com/photo-1754039985001-ccafee437736?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwcHJvamVjdCUyMGNvZGluZ3xlbnwxfHx8fDE3NjU4MjMwMjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    id: 3,
    title: "HackVIT 3.0",
    date: "Sep 22-24, 2025",
    attendees: 250,
    highlights: "36-hour hackathon, 60 teams, ₹2L+ prizes",
    imageUrl: "https://images.unsplash.com/photo-1582138825658-fb952c08b282?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXZlbG9wZXIlMjB0ZWFtJTIwd29ya3NwYWNlfGVufDF8fHx8MTc2NTgyMzAyMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    id: 4,
    title: "Flutter Forward",
    date: "Aug 5, 2025",
    attendees: 120,
    highlights: "Cross-platform development workshop, 20 apps deployed",
    imageUrl: "https://images.unsplash.com/photo-1754039985001-ccafee437736?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwcHJvamVjdCUyMGNvZGluZ3xlbnwxfHx8fDE3NjU4MjMwMjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    id: 5,
    title: "Git & GitHub Bootcamp",
    date: "Jul 12, 2025",
    attendees: 200,
    highlights: "Version control fundamentals, collaboration workflows",
    imageUrl: "https://images.unsplash.com/photo-1699962700166-be0200d7bf97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25mZXJlbmNlJTIwdGVjaCUyMGV2ZW50fGVufDF8fHx8MTc2NTgyMzAyM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    id: 6,
    title: "Cloud Study Session",
    date: "Jun 18, 2025",
    attendees: 90,
    highlights: "GCP fundamentals, hands-on labs, cloud certifications",
    imageUrl: "https://images.unsplash.com/photo-1754039985001-ccafee437736?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwcHJvamVjdCUyMGNvZGluZ3xlbnwxfHx8fDE3NjU4MjMwMjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  }
];

export function PastEvents() {
  return (
    <section id="past-events" className="px-4 md:px-8 py-20 relative bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="bg-black border-8 border-black p-4 inline-block">
            <h2 className="text-white uppercase tracking-tight">Past Events</h2>
          </div>
          <div className="bg-white border-4 border-black px-6 py-3">
            <p className="text-black uppercase tracking-wider">Mission Archives</p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {pastEvents.map((event, index) => (
            <div 
              key={event.id} 
              className="bg-white border-8 border-black relative overflow-hidden group hover:translate-x-1 hover:translate-y-1 transition-transform"
            >
              {/* Featured event glow */}
              {index === 0 && (
                <div className="absolute -top-2 -left-2 w-4 h-4 bg-black rounded-full z-10" style={{ boxShadow: '0 0 15px 4px rgba(0,0,0,0.6)' }}></div>
              )}

              <div className="h-48 overflow-hidden border-b-8 border-black">
                <ImageWithFallback 
                  src={event.imageUrl}
                  alt={event.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6">
                <h3 className="text-black uppercase tracking-tight mb-3">{event.title}</h3>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-black" strokeWidth={3} />
                    <span className="text-black uppercase tracking-wide">{event.date}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-black" strokeWidth={3} />
                    <span className="text-black uppercase tracking-wide">{event.attendees} Attendees</span>
                  </div>
                </div>

                <div className="border-4 border-black p-3 bg-black">
                  <div className="flex items-start gap-2">
                    <Award className="w-4 h-4 text-white flex-shrink-0 mt-1" strokeWidth={3} />
                    <p className="text-white text-sm uppercase tracking-wide">
                      {event.highlights}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

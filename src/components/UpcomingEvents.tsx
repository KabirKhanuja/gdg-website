import { Calendar, MapPin, Users, ArrowRight } from 'lucide-react';

interface Event {
  id: number;
  title: string;
  date: string;
  time: string;
  location: string;
  attendees: number;
  category: string;
  description: string;
}

const upcomingEvents: Event[] = [
  {
    id: 1,
    title: "Cloud Native Workshop",
    date: "Dec 22, 2025",
    time: "10:00 AM",
    location: "Tech Lab 3, VIT Pune",
    attendees: 120,
    category: "Workshop",
    description: "Deep dive into Kubernetes, Docker, and cloud-native architectures with hands-on labs."
  },
  {
    id: 2,
    title: "AI/ML Hackathon",
    date: "Jan 10-12, 2026",
    time: "48 Hours",
    location: "Main Campus",
    attendees: 200,
    category: "Hackathon",
    description: "Build intelligent solutions using machine learning and compete for exciting prizes."
  },
  {
    id: 3,
    title: "Web3 Fundamentals",
    date: "Jan 18, 2026",
    time: "2:00 PM",
    location: "Auditorium Hall",
    attendees: 150,
    category: "Seminar",
    description: "Introduction to blockchain, smart contracts, and decentralized applications."
  },
  {
    id: 4,
    title: "Open Source Sprint",
    date: "Feb 1, 2026",
    time: "9:00 AM",
    location: "Computer Lab 2",
    attendees: 80,
    category: "Sprint",
    description: "Contribute to real-world open source projects with mentorship from maintainers."
  }
];

export function UpcomingEvents() {
  return (
    <section id="upcoming-events" className="px-4 md:px-8 py-20 relative">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="bg-white border-8 border-black p-4 inline-block">
            <h2 className="text-black uppercase tracking-tight">Upcoming Events</h2>
          </div>
          <div className="bg-black border-4 border-white px-6 py-3">
            <p className="text-white uppercase tracking-wider">Launch Schedule</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {upcomingEvents.map((event, index) => (
            <div 
              key={event.id} 
              className="bg-white border-8 border-black p-6 relative group hover:translate-x-1 hover:translate-y-1 transition-transform"
            >
              {/* Star glow accent */}
              {index === 0 && (
                <div className="absolute -top-2 -right-2 w-4 h-4 bg-white rounded-full" style={{ boxShadow: '0 0 20px 5px rgba(255,255,255,0.8)' }}></div>
              )}

              <div className="flex items-start justify-between mb-4">
                <div className="bg-black border-4 border-black px-4 py-2">
                  <span className="text-white uppercase tracking-wider">{event.category}</span>
                </div>
                <Calendar className="w-6 h-6 text-black" strokeWidth={3} />
              </div>

              <h3 className="text-black uppercase tracking-tight mb-4">{event.title}</h3>

              <p className="text-black mb-6">
                {event.description}
              </p>

              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3 border-4 border-black p-3">
                  <Calendar className="w-5 h-5 text-black" strokeWidth={3} />
                  <span className="text-black uppercase tracking-wide">{event.date} • {event.time}</span>
                </div>

                <div className="flex items-center gap-3 border-4 border-black p-3">
                  <MapPin className="w-5 h-5 text-black" strokeWidth={3} />
                  <span className="text-black uppercase tracking-wide">{event.location}</span>
                </div>

                <div className="flex items-center gap-3 border-4 border-black p-3">
                  <Users className="w-5 h-5 text-black" strokeWidth={3} />
                  <span className="text-black uppercase tracking-wide">{event.attendees} Expected</span>
                </div>
              </div>

              <button className="w-full bg-black text-white border-4 border-black px-6 py-3 uppercase tracking-wider hover:bg-white hover:text-black transition-colors flex items-center justify-center gap-2 group">
                Register Now
                <ArrowRight className="w-5 h-5" strokeWidth={3} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

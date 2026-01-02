import { motion } from 'motion/react';
import { MapPin, Calendar } from 'lucide-react';

export function Voyage() {
  const locations = [
    {
      id: 1,
      city: 'Chennai',
      country: 'India',
      chapter: 'Chapter One',
      status: 'Completed',
      date: 'January - March 2024',
      description: 'The inaugural voyage in Chennai explored the intersection of colonial legacy and contemporary displacement, mapping stories from fishing communities and urban migrants.',
      venues: ['Cholamandal Artists\' Village', 'Government Museum'],
      artworks: 156,
    },
    {
      id: 2,
      city: 'Mumbai',
      country: 'India',
      chapter: 'Chapter Two',
      status: 'Current',
      date: 'April - July 2024',
      description: 'Mumbai\'s iteration centers on labor, migration, and the invisible workers who built this city of dreams. A collaboration with mill workers, street vendors, and community organizers.',
      venues: ['Dr. Bhau Daji Lad Museum', 'Project 88'],
      artworks: 203,
    },
    {
      id: 3,
      city: 'Goa',
      country: 'India',
      chapter: 'Chapter Three',
      status: 'Upcoming',
      date: 'August - October 2024',
      description: 'Goa\'s chapter explores tourism, displacement, and the erasure of local communities. Working with fishing villages and those pushed out by development.',
      venues: ['Sunaparanta Centre', 'Museum of Goa'],
      artworks: 'TBA',
    },
  ];

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="font-serif text-6xl md:text-8xl mb-8 tracking-tight">
            The Voyage
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mb-20 leading-relaxed">
            An exhibition that moves, transforms, and adapts. Each city becomes a new chapter
            in an ongoing story of memory, displacement, and the vertices where lives intersect.
          </p>
        </motion.div>

        <div className="space-y-24">
          {locations.map((location, index) => (
            <motion.article
              key={location.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 border-t border-foreground/10 pt-12"
            >
              {/* Left Column - Chapter Info */}
              <div className="lg:col-span-4 space-y-4">
                <div>
                  <div className="text-sm text-muted-foreground mb-2">{location.chapter}</div>
                  <h2 className="font-serif text-5xl tracking-tight mb-2">
                    {location.city}
                  </h2>
                  <p className="text-muted-foreground">{location.country}</p>
                </div>

                <div className={`inline-flex px-4 py-2 text-sm ${
                  location.status === 'Current' 
                    ? 'bg-accent text-accent-foreground' 
                    : location.status === 'Completed'
                    ? 'bg-foreground/10 text-foreground'
                    : 'bg-muted text-muted-foreground'
                }`}>
                  {location.status}
                </div>

                <div className="space-y-3 pt-4">
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 mt-1 text-muted-foreground" />
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">Exhibition Period</div>
                      <div>{location.date}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 mt-1 text-muted-foreground" />
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">Venues</div>
                      <div>{location.venues.join(', ')}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column - Description */}
              <div className="lg:col-span-8 space-y-6">
                <p className="text-lg leading-relaxed text-muted-foreground">
                  {location.description}
                </p>

                <div className="grid grid-cols-2 gap-6 pt-6">
                  <div className="border-l-2 border-foreground/10 pl-6">
                    <div className="text-sm text-muted-foreground mb-1">Artworks</div>
                    <div className="text-3xl font-serif">{location.artworks}</div>
                  </div>
                  {location.status === 'Completed' && (
                    <div className="border-l-2 border-foreground/10 pl-6">
                      <div className="text-sm text-muted-foreground mb-1">Visitors</div>
                      <div className="text-3xl font-serif">
                        {location.id === 1 ? '12K+' : '18K+'}
                      </div>
                    </div>
                  )}
                </div>

                {location.status !== 'Planned' && (
                  <motion.button
                    whileHover={{ x: 10 }}
                    className="flex items-center gap-2 text-accent border-b border-accent pb-1 mt-8"
                  >
                    {location.status === 'Completed' ? 'View Archive' : 'Learn More'}
                  </motion.button>
                )}
              </div>
            </motion.article>
          ))}
        </div>

        {/* Call to Action */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-32 pt-20 border-t border-foreground/10"
        >
          <h2 className="font-serif text-4xl md:text-5xl mb-8 tracking-tight">
            Bring the Exhibition to Your City
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mb-8 leading-relaxed">
            Voyage Permanent is designed to adapt and transform. We work with local
            communities, artists, and institutions to create unique iterations that
            respond to each city's specific histories and contexts.
          </p>
          <motion.a
            href="/contact"
            whileHover={{ x: 10 }}
            className="inline-flex items-center gap-2 text-accent border-b border-accent pb-1"
          >
            Contact Us About Hosting
          </motion.a>
        </motion.section>
      </div>
    </div>
  );
}
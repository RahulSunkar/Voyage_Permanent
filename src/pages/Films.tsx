import { motion } from 'motion/react';
import { Play, Clock, Calendar } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function Films() {
  const films = [
    {
      id: 1,
      title: 'The Invisible Thread',
      subtitle: 'A Study in Connection and Displacement',
      duration: '42 min',
      year: '2024',
      director: 'Collective Direction',
      synopsis: 'Through fragmented narratives and layered testimonies, this film explores the invisible threads that connect displaced communities across continents. It asks: what binds us to places we\'ve never been? To people we\'ve never met? To futures we can only imagine?',
      poster: 'https://images.unsplash.com/photo-1695114584354-13e1910d491b?w=1200',
      stills: [
        'https://images.unsplash.com/photo-1600903781679-7ea3cbc564c3?w=600',
        'https://images.unsplash.com/photo-1660251406411-589fa0b05604?w=600',
        'https://images.unsplash.com/photo-1646363976310-ca9509f17260?w=600',
      ],
      screenings: [
        { venue: 'Palais de Tokyo', city: 'Paris', date: 'March 15, 2024' },
        { venue: 'KW Institute', city: 'Berlin', date: 'June 22, 2024' },
        { venue: 'MASP', city: 'São Paulo', date: 'September 10, 2024' },
      ],
      credits: [
        { role: 'Direction', name: 'Collective' },
        { role: 'Cinematography', name: 'Various Artists' },
        { role: 'Sound Design', name: 'Collaborative' },
        { role: 'Editing', name: 'Non-Linear Collective' },
      ],
      themes: ['Displacement', 'Memory', 'Connection', 'Diaspora'],
      languages: ['French', 'German', 'Portuguese', 'Arabic', 'English'],
    },
    {
      id: 2,
      title: 'Memory Maps',
      subtitle: 'Cartographies of the Unseen',
      duration: '38 min',
      year: '2024',
      director: 'Collective Direction',
      synopsis: 'What does it mean to map memory? To create cartographies of places that exist only in recollection, imagination, and longing? This film layers personal testimonies with experimental cinematography to create a geography of the invisible—places that persist despite their erasure.',
      poster: 'https://images.unsplash.com/photo-1600903781679-7ea3cbc564c3?w=1200',
      stills: [
        'https://images.unsplash.com/photo-1762436933065-fe6d7f51d4f3?w=600',
        'https://images.unsplash.com/photo-1761973193217-4908920fcad5?w=600',
        'https://images.unsplash.com/photo-1663043188237-01565028db93?w=600',
      ],
      screenings: [
        { venue: 'Le Bal', city: 'Paris', date: 'April 8, 2024' },
        { venue: 'Berlinische Galerie', city: 'Berlin', date: 'July 14, 2024' },
        { venue: 'Instituto Tomie Ohtake', city: 'São Paulo', date: 'October 3, 2024' },
      ],
      credits: [
        { role: 'Direction', name: 'Collective' },
        { role: 'Cinematography', name: 'Various Artists' },
        { role: 'Archival Research', name: 'Community Historians' },
        { role: 'Narrative Structure', name: 'Collaborative Process' },
      ],
      themes: ['Memory', 'Place', 'Cartography', 'Erasure'],
      languages: ['Spanish', 'Portuguese', 'French', 'Swahili', 'English'],
    },
  ];

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <h1 className="font-serif text-6xl md:text-8xl mb-8 tracking-tight">Films</h1>
          <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
            Two cinematic journeys that weave together fragmented narratives, layered voices,
            and the poetry of displacement. Each film is a collaborative work involving
            multiple communities across continents.
          </p>
        </motion.div>

        <div className="space-y-32">
          {films.map((film, filmIndex) => (
            <motion.article
              key={film.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-12"
            >
              {/* Film Poster */}
              <div className="relative aspect-[16/9] grain overflow-hidden group cursor-pointer">
                <ImageWithFallback
                  src={film.poster}
                  alt={film.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <Play className="w-8 h-8 text-white ml-1" fill="white" />
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 text-white">
                  <h2 className="font-serif text-5xl md:text-7xl mb-3 tracking-tight">
                    {film.title}
                  </h2>
                  <p className="text-xl md:text-2xl font-serif text-white/80">
                    {film.subtitle}
                  </p>
                </div>
              </div>

              {/* Film Details */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                {/* Left: Meta Info */}
                <div className="lg:col-span-4 space-y-8">
                  <div className="flex items-center gap-6 text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Clock className="w-5 h-5" />
                      <span>{film.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-5 h-5" />
                      <span>{film.year}</span>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm uppercase tracking-wider mb-3 text-muted-foreground">
                      Themes
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {film.themes.map((theme) => (
                        <span
                          key={theme}
                          className="px-3 py-1 bg-muted text-sm"
                        >
                          {theme}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm uppercase tracking-wider mb-3 text-muted-foreground">
                      Languages
                    </h3>
                    <p className="text-sm leading-relaxed">
                      {film.languages.join(', ')}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-sm uppercase tracking-wider mb-3 text-muted-foreground">
                      Credits
                    </h3>
                    <div className="space-y-2">
                      {film.credits.map((credit, idx) => (
                        <div key={idx} className="text-sm">
                          <span className="text-muted-foreground">{credit.role}:</span>{' '}
                          {credit.name}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right: Synopsis & Screenings */}
                <div className="lg:col-span-8 space-y-12">
                  <div>
                    <h3 className="text-2xl mb-6">Synopsis</h3>
                    <p className="text-lg leading-relaxed text-muted-foreground">
                      {film.synopsis}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-2xl mb-6">Screenings</h3>
                    <div className="space-y-6">
                      {film.screenings.map((screening, idx) => (
                        <div
                          key={idx}
                          className="flex items-start justify-between border-b border-foreground/10 pb-4"
                        >
                          <div>
                            <h4 className="mb-1">{screening.venue}</h4>
                            <p className="text-sm text-muted-foreground">{screening.city}</p>
                          </div>
                          <div className="text-sm text-muted-foreground text-right">
                            {screening.date}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Film Stills */}
              <div>
                <h3 className="text-2xl mb-6">Stills</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {film.stills.map((still, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: idx * 0.1 }}
                      className="aspect-[4/3] overflow-hidden"
                    >
                      <ImageWithFallback
                        src={still}
                        alt={`${film.title} still ${idx + 1}`}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      />
                    </motion.div>
                  ))}
                </div>
              </div>

              {filmIndex < films.length - 1 && (
                <div className="pt-20 border-t border-foreground/10" />
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}

import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function Home() {
  const [showPromo, setShowPromo] = useState(true);
  const [videoEnded, setVideoEnded] = useState(false);

  useEffect(() => {
    // Auto-skip promo after 10 seconds if user doesn't skip
    const timer = setTimeout(() => {
      if (showPromo && !videoEnded) {
        setShowPromo(false);
      }
    }, 10000);

    return () => clearTimeout(timer);
  }, [showPromo, videoEnded]);

  const handleVideoEnd = () => {
    setVideoEnded(true);
    setTimeout(() => setShowPromo(false), 500);
  };

  const artworks = [
    { id: 1, image: 'https://images.unsplash.com/photo-1600903781679-7ea3cbc564c3?w=600', title: 'Abstract I' },
    { id: 2, image: 'https://images.unsplash.com/photo-1660251406411-589fa0b05604?w=600', title: 'Portrait Series' },
    { id: 3, image: 'https://images.unsplash.com/photo-1646363976310-ca9509f17260?w=600', title: 'Gallery Space' },
    { id: 4, image: 'https://images.unsplash.com/photo-1762436933065-fe6d7f51d4f3?w=600', title: 'Urban Memory' },
    { id: 5, image: 'https://images.unsplash.com/photo-1761973193217-4908920fcad5?w=600', title: 'Temporal' },
    { id: 6, image: 'https://images.unsplash.com/photo-1663043188237-01565028db93?w=600', title: 'Voices' },
  ];

  const films = [
    {
      id: 1,
      title: 'The Invisible Thread',
      description: 'A cinematic exploration of connection and displacement',
      image: 'https://images.unsplash.com/photo-1695114584354-13e1910d491b?w=800',
      duration: '42 min',
    },
    {
      id: 2,
      title: 'Memory Maps',
      description: 'Stories told through fragmented narratives and layered voices',
      image: 'https://images.unsplash.com/photo-1600903781679-7ea3cbc564c3?w=800',
      duration: '38 min',
    },
  ];

  const products = [
    {
      id: 1,
      name: 'Exhibition Catalog',
      description: 'Coffee Table Book',
      image: 'https://images.unsplash.com/photo-1552916353-1ce86325841d?w=400',
    },
    {
      id: 2,
      name: 'Memory Book',
      description: 'Collected Stories & Images',
      image: 'https://images.unsplash.com/photo-1600903781679-7ea3cbc564c3?w=400',
    },
    {
      id: 3,
      name: 'Exhibition Tote',
      description: 'Limited Edition',
      image: 'https://images.unsplash.com/photo-1646363976310-ca9509f17260?w=400',
    },
    {
      id: 4,
      name: 'Postcard Set',
      description: '12 Selected Works',
      image: 'https://images.unsplash.com/photo-1761973193217-4908920fcad5?w=400',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Promo Video Intro */}
      <AnimatePresence>
        {showPromo && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="fixed inset-0 z-50 bg-black"
          >
            <video
              autoPlay
              muted
              playsInline
              onEnded={handleVideoEnd}
              className="w-full h-full object-cover"
            >
              <source src="https://cdn.coverr.co/videos/coverr-black-and-white-portrait-of-a-man-4580/1080p.mp4" type="video/mp4" />
            </video>

            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-center">
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2, duration: 0.8 }}
                onClick={() => setShowPromo(false)}
                className="text-white border border-white px-8 py-3 hover:bg-white hover:text-black transition-all duration-300"
              >
                Enter Exhibition
              </motion.button>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center text-white pointer-events-none"
            >
              <h1 className="font-serif text-5xl md:text-7xl mb-4 tracking-tight">
                Voyage Permanent
              </h1>
              <p className="text-xl md:text-2xl font-serif text-white/80">
                Exploitation of the …
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center grain overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-background z-10" />
        
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="https://cdn.coverr.co/videos/coverr-black-and-white-portrait-of-a-man-4580/1080p.mp4" type="video/mp4" />
        </video>

        <div className="relative z-20 text-center text-white px-6 max-w-5xl">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="font-serif text-6xl md:text-8xl lg:text-9xl mb-8 tracking-tight"
          >
            Voyage Permanent
          </motion.h1>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
            className="font-serif text-3xl md:text-5xl mb-12 tracking-wide"
          >
            Exploitation of the …
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.6, ease: "easeOut" }}
            className="text-lg md:text-xl leading-relaxed max-w-3xl mx-auto font-light tracking-wide"
          >
            An ongoing journey through memory, displacement, and the invisible threads
            <br />
            that bind us to places we've never been and people we've never met.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20"
        >
          <ChevronDown className="w-8 h-8 text-white animate-bounce" />
        </motion.div>
      </section>

      {/* Exhibition Concept */}
      <section className="py-32 px-6 lg:px-12 max-w-screen-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="font-serif text-5xl md:text-7xl mb-12 tracking-tight">
            The Exhibition
          </h2>
          
          <div className="space-y-8 text-lg leading-relaxed">
            <p className="text-muted-foreground">
              Voyage Permanent is not a singular event—it is a continuous exploration,
              an exhibition that breathes across cities, through time, and within the
              spaces between documented history and lived experience.
            </p>
            
            <p className="text-muted-foreground">
              We map the vertices—those intersections of lives, places, and stories—where
              exploitation becomes visible only in its absence. Where memory fractures and
              reforms. Where invisible people leave their mark on film, on paper, in silence.
            </p>

            <p className="text-muted-foreground">
              This is an archive of what remains. Of what persists. Of what we carry forward
              even when we don't know we're carrying it.
            </p>
          </div>

          <Link to="/about">
            <motion.button
              whileHover={{ x: 10 }}
              className="mt-12 flex items-center gap-2 text-accent border-b border-accent pb-1"
            >
              Learn More About the Concept
            </motion.button>
          </Link>
        </motion.div>
      </section>

      {/* Art Preview Grid */}
      <section className="py-32 px-6 lg:px-12 bg-black text-white">
        <div className="max-w-screen-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <h2 className="font-serif text-5xl md:text-7xl mb-6 tracking-tight">
              Art & Photography
            </h2>
            <p className="text-white/60 text-lg max-w-2xl">
              A collection of over 1000 artworks exploring experimental techniques,
              human stories, and the visible traces of invisible lives.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8 mb-12">
            {artworks.map((artwork, index) => (
              <motion.div
                key={artwork.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="aspect-[3/4] relative overflow-hidden group cursor-pointer"
              >
                <ImageWithFallback
                  src={artwork.image}
                  alt={artwork.title}
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                  <p className="text-white font-serif text-xl">{artwork.title}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <Link to="/gallery">
            <motion.button
              whileHover={{ x: 10 }}
              className="flex items-center gap-2 text-white border-b border-white pb-1"
            >
              View Full Gallery
            </motion.button>
          </Link>
        </div>
      </section>

      {/* Films Section */}
      <section className="py-32 px-6 lg:px-12 max-w-screen-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="font-serif text-5xl md:text-7xl mb-6 tracking-tight">
            Films
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Two cinematic journeys that weave together fragmented narratives,
            layered voices, and the poetry of displacement.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          {films.map((film, index) => (
            <motion.div
              key={film.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="group cursor-pointer"
            >
              <div className="aspect-[16/9] relative overflow-hidden mb-6 grain">
                <ImageWithFallback
                  src={film.image}
                  alt={film.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />
                <div className="absolute top-6 right-6 bg-white/10 backdrop-blur-sm px-4 py-2 text-white text-sm">
                  {film.duration}
                </div>
              </div>
              
              <h3 className="font-serif text-3xl md:text-4xl mb-3">{film.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{film.description}</p>
            </motion.div>
          ))}
        </div>

        <Link to="/films">
          <motion.button
            whileHover={{ x: 10 }}
            className="mt-12 flex items-center gap-2 text-accent border-b border-accent pb-1"
          >
            Explore the Films
          </motion.button>
        </Link>
      </section>

      {/* Products/Artifacts */}
      <section className="py-32 px-6 lg:px-12 bg-muted/30">
        <div className="max-w-screen-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <h2 className="font-serif text-5xl md:text-7xl mb-6 tracking-tight">
              Artifacts
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl">
              Cultural objects that extend the exhibition beyond the gallery walls.
              Each piece carries the memory of the work forward.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="aspect-square bg-white mb-4 overflow-hidden">
                  <ImageWithFallback
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h4 className="mb-1">{product.name}</h4>
                <p className="text-sm text-muted-foreground">{product.description}</p>
              </motion.div>
            ))}
          </div>

          <Link to="/products">
            <motion.button
              whileHover={{ x: 10 }}
              className="mt-12 flex items-center gap-2 text-accent border-b border-accent pb-1"
            >
              View All Artifacts
            </motion.button>
          </Link>
        </div>
      </section>

      {/* Locations Preview */}
      <section className="py-32 px-6 lg:px-12 max-w-screen-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <h2 className="font-serif text-5xl md:text-7xl mb-12 tracking-tight">
            The Voyage
          </h2>
          
          <p className="text-muted-foreground text-lg leading-relaxed mb-8">
            This exhibition moves. It transforms. It adapts to each city it inhabits,
            creating new dialogues between place, memory, and the communities that hold them.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {['Chennai', 'Mumbai', 'Goa'].map((city, index) => (
              <motion.div
                key={city}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="py-4 border-b border-foreground/10"
              >
                <span className="text-sm text-muted-foreground">Chapter {index + 1}</span>
                <h3 className="text-2xl font-serif mt-1">{city}</h3>
              </motion.div>
            ))}
          </div>

          <Link to="/voyage">
            <motion.button
              whileHover={{ x: 10 }}
              className="flex items-center gap-2 text-accent border-b border-accent pb-1"
            >
              Explore All Locations
            </motion.button>
          </Link>
        </motion.div>
      </section>
    </div>
  );
}

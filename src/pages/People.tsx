import { motion } from 'motion/react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function People() {
  const voices = [
    {
      id: 1,
      name: 'Amara',
      location: 'Paris / Dakar',
      story: 'I carry two cities in my body. Paris is where I work, where I sleep, where my children go to school. But Dakar is where I dream. Every morning I wake up speaking Wolof before I remember where I am.',
      image: 'https://images.unsplash.com/photo-1660251406411-589fa0b05604?w=600',
      theme: 'Displacement',
    },
    {
      id: 2,
      name: 'João',
      location: 'São Paulo',
      story: 'My grandfather built this city with his hands. Literally. He was a construction worker who helped raise these towers. But he never owned a single brick of what he built. That\'s the story of São Paulo—built by those who can\'t afford to live in it.',
      image: 'https://images.unsplash.com/photo-1663043188237-01565028db93?w=600',
      theme: 'Labor',
    },
    {
      id: 3,
      name: 'Elif',
      location: 'Berlin',
      story: 'I photograph walls because walls have memory. They remember what was on the other side. Even after they fall, the memory remains. Berlin taught me that separation is never complete—there are always cracks where things seep through.',
      image: 'https://images.unsplash.com/photo-1660251406411-589fa0b05604?w=600',
      theme: 'Memory',
    },
    {
      id: 4,
      name: 'Ravi',
      location: 'Mumbai / Berlin',
      story: 'People ask why I left. As if leaving is ever a choice. As if staying is ever simple. The truth is, I\'m still in Mumbai every day. It\'s in how I cook, how I think, how I move through space. Geography doesn\'t define presence.',
      image: 'https://images.unsplash.com/photo-1663043188237-01565028db93?w=600',
      theme: 'Diaspora',
    },
    {
      id: 5,
      name: 'Fatima',
      location: 'Paris',
      story: 'Cleaning offices at night means I know this city differently. I see it empty. I see the mess that gets hidden. I know which companies treat workers well by how they leave their spaces. Invisibility gives you a certain kind of vision.',
      image: 'https://images.unsplash.com/photo-1660251406411-589fa0b05604?w=600',
      theme: 'Labor',
    },
    {
      id: 6,
      name: 'Marcus',
      location: 'São Paulo',
      story: 'I document street vendors because they\'re the real historians of this city. They know every corner, every change, every development project that displaces communities. Their stories are the stories that don\'t make it into the official archives.',
      image: 'https://images.unsplash.com/photo-1663043188237-01565028db93?w=600',
      theme: 'Documentation',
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
          <h1 className="font-serif text-6xl md:text-8xl mb-8 tracking-tight">
            People & Voices
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
            At the heart of Voyage Permanent are the voices of those often rendered invisible—
            migrant workers, displaced communities, the uncounted and unheard. These are their
            stories, shared with consent and in partnership.
          </p>
        </motion.div>

        {/* Introduction */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-24 max-w-4xl"
        >
          <h2 className="font-serif text-4xl mb-8 tracking-tight">
            Centering the Invisible
          </h2>
          <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
            <p>
              This exhibition exists because of the generosity of individuals who chose to
              share their experiences, their memories, their truths. Every story here was
              recorded with full consent. Every image was taken in collaboration. Every voice
              chose to be heard.
            </p>
            <p>
              We don't claim to speak for anyone. We create space for people to speak for
              themselves—on their own terms, in their own languages, with their own
              frameworks of understanding.
            </p>
          </div>
        </motion.section>

        {/* Voices Grid */}
        <div className="space-y-24">
          {voices.map((voice, index) => (
            <motion.article
              key={voice.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? 'lg:grid-flow-dense' : ''
              }`}
            >
              <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                <div className="aspect-[3/4] bg-muted overflow-hidden">
                  <ImageWithFallback
                    src={voice.image}
                    alt={voice.name}
                    className="w-full h-full object-cover grayscale"
                  />
                </div>
              </div>

              <div className={`space-y-6 ${index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                <div>
                  <div className="inline-block px-3 py-1 bg-muted text-sm mb-4">
                    {voice.theme}
                  </div>
                  <h3 className="font-serif text-4xl md:text-5xl mb-2 tracking-tight">
                    {voice.name}
                  </h3>
                  <p className="text-muted-foreground">{voice.location}</p>
                </div>

                <blockquote className="text-xl leading-relaxed border-l-2 border-accent pl-6 italic">
                  "{voice.story}"
                </blockquote>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Participation Section */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-32 pt-20 border-t border-foreground/10 max-w-4xl"
        >
          <h2 className="font-serif text-4xl md:text-5xl mb-8 tracking-tight">
            Share Your Story
          </h2>
          <div className="space-y-6 text-lg leading-relaxed text-muted-foreground mb-8">
            <p>
              Voyage Permanent is an ongoing project. We continue to collect stories,
              testimonies, and experiences from communities around the world. If you would
              like to contribute your voice to this work, we would be honored to listen.
            </p>
            <p>
              All participation is voluntary and collaborative. You maintain full control over
              how your story is told, what is shared, and how you are represented. We work
              with consent at every stage of the process.
            </p>
          </div>
          <motion.a
            href="/contact"
            whileHover={{ x: 10 }}
            className="inline-flex items-center gap-2 text-accent border-b border-accent pb-1"
          >
            Get in Touch
          </motion.a>
        </motion.section>
      </div>
    </div>
  );
}

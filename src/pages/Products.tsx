import { motion } from 'motion/react';
import { useState } from 'react';
import { X, BookOpen, Scissors, Package, Palette } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function Products() {
  const [selectedProduct, setSelectedProduct] = useState<any>(null);

  const creationSteps = [
    {
      id: 1,
      icon: Palette,
      title: 'Design Philosophy',
      description: 'Each artifact begins with a question: How can this object extend the exhibition beyond gallery walls? How can it carry memory forward? We design with intention, ensuring every element aligns with our values.',
      image: 'https://images.unsplash.com/photo-1552916353-1ce86325841d?w=800',
    },
    {
      id: 2,
      icon: BookOpen,
      title: 'Content Curation',
      description: 'Working with participants, we curate which images, stories, and documents to include. This is a collaborative editorial process where contributors have final say over their representation.',
      image: 'https://images.unsplash.com/photo-1600903781679-7ea3cbc564c3?w=800',
    },
    {
      id: 3,
      icon: Scissors,
      title: 'Ethical Production',
      description: 'We partner exclusively with worker cooperatives and fair-wage producers. Materials are sustainably sourced. Production timelines respect workers\' needs. Quality over speed, always.',
      image: 'https://images.unsplash.com/photo-1646363976310-ca9509f17260?w=800',
    },
    {
      id: 4,
      icon: Package,
      title: 'Distribution & Access',
      description: 'Artifacts are priced to cover production costs, not to generate profit. Proceeds support the ongoing exhibition and community partners. We also provide free copies to participants and community organizations.',
      image: 'https://images.unsplash.com/photo-1761973193217-4908920fcad5?w=800',
    },
  ];

  const products = [
    {
      id: 1,
      name: 'Exhibition Catalog',
      category: 'Coffee Table Book',
      description: 'A comprehensive documentation of the exhibition across all cities. 400 pages of photography, essays, and testimonies.',
      image: 'https://images.unsplash.com/photo-1552916353-1ce86325841d?w=800',
      details: {
        format: 'Hardcover, 400 pages',
        dimensions: '12" × 16" (30.5cm × 40.6cm)',
        language: 'Multilingual (English, French, Portuguese, German, Spanish)',
        publisher: 'Voyage Permanent Press',
        year: '2024',
        isbn: '978-0-XXX-XXXXX-X',
      },
      concept: 'More than a catalog, this book is designed as a permanent archive. Each chapter corresponds to a city in the voyage, with essays by local scholars and testimonies from participants. The book itself is a cultural artifact—a way for the exhibition to persist beyond its physical installations.',
      price: 'Available at exhibition venues',
    },
    {
      id: 2,
      name: 'Memory Book',
      category: 'Collected Stories',
      description: 'A compilation of personal narratives, photographs, and fragments from participants across all locations.',
      image: 'https://images.unsplash.com/photo-1600903781679-7ea3cbc564c3?w=800',
      details: {
        format: 'Softcover, 240 pages',
        dimensions: '8.5" × 11" (21.6cm × 27.9cm)',
        language: 'Original languages with translations',
        publisher: 'Voyage Permanent Press',
        year: '2024',
        isbn: '978-0-XXX-XXXXX-X',
      },
      concept: 'A more intimate companion to the exhibition catalog. This book centers the voices of participants, presenting their stories in their own words. It includes handwritten notes, family photographs, and personal documents shared by contributors—a collective memory made tangible.',
      price: 'Available at exhibition venues',
    },
    {
      id: 3,
      name: 'Exhibition Tote',
      category: 'Limited Edition',
      description: 'Heavy canvas tote featuring exhibition artwork. Produced ethically in partnership with worker cooperatives.',
      image: 'https://images.unsplash.com/photo-1646363976310-ca9509f17260?w=800',
      details: {
        material: '100% organic cotton canvas',
        dimensions: '15" × 16" × 6" (38cm × 40.6cm × 15.2cm)',
        production: 'Made in partnership with worker cooperatives',
        design: 'Features selected exhibition artwork',
        edition: 'Limited run of 500 per city',
      },
      concept: 'Every aspect of this tote is intentional. The canvas is organic and ethically sourced. Production happens through worker cooperatives that pay fair wages. The design features artwork from the exhibition, making it both functional and a piece of the collection. This is cultural production that aligns with our values.',
      price: 'Available at exhibition venues',
    },
    {
      id: 4,
      name: 'Postcard Set',
      category: '12 Selected Works',
      description: 'A curated selection of 12 artworks from the exhibition, printed on archival paper.',
      image: 'https://images.unsplash.com/photo-1761973193217-4908920fcad5?w=800',
      details: {
        format: '12 postcards in presentation box',
        dimensions: '4" × 6" (10.2cm × 15.2cm)',
        paper: 'Archival quality matte finish',
        production: 'Printed using sustainable practices',
        packaging: 'Recyclable presentation box',
      },
      concept: 'Postcards have always been about sending fragments of experience across distance. These cards extend that tradition—each one captures a moment from the exhibition that can be shared, sent, kept. They\'re designed to travel, to create new connections, to carry the exhibition forward into everyday life.',
      price: 'Available at exhibition venues',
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
          <h1 className="font-serif text-6xl md:text-8xl mb-8 tracking-tight">Artifacts</h1>
          <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
            These are not products—they are cultural artifacts that extend the exhibition
            beyond gallery walls. Each object is produced ethically and designed to carry
            the memory of the work forward.
          </p>
        </motion.div>

        {/* Philosophy */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-24 max-w-4xl"
        >
          <h2 className="font-serif text-4xl mb-8 tracking-tight">Our Approach</h2>
          <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
            <p>
              In an exhibition about exploitation, every decision about production matters.
              These objects are created in partnership with worker cooperatives, using
              sustainable materials and ethical labor practices.
            </p>
            <p>
              We don't sell these items for profit. Proceeds support the ongoing work of
              the exhibition and the communities involved in its creation. They are available
              at exhibition venues as a way to extend engagement with the work.
            </p>
          </div>
        </motion.section>

        {/* Creation Steps */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-32"
        >
          <h2 className="font-serif text-5xl md:text-6xl mb-12 tracking-tight">
            How We Create Our Artifacts
          </h2>
          <div className="max-w-4xl space-y-8 text-lg leading-relaxed text-muted-foreground mb-20">
            <p>
              Creating artifacts for an exhibition about exploitation requires deep ethical
              consideration at every stage. From design to production to distribution, we
              ensure that these objects embody the values we explore in the exhibition itself.
            </p>
          </div>

          <div className="space-y-24">
            {creationSteps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:grid-flow-dense' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                  <div className="aspect-[4/3] bg-muted overflow-hidden">
                    <ImageWithFallback
                      src={step.image}
                      alt={step.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div className={`space-y-6 ${index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="w-16 h-16 bg-accent text-accent-foreground flex items-center justify-center"
                  >
                    <step.icon className="w-8 h-8" />
                  </motion.div>

                  <div>
                    <div className="text-sm text-accent mb-2">Step {step.id}</div>
                    <h3 className="font-serif text-4xl mb-4 tracking-tight">
                      {step.title}
                    </h3>
                    <p className="text-lg leading-relaxed text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* The Artifacts */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="font-serif text-5xl md:text-6xl mb-8 tracking-tight">
            The Artifacts
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
            Each artifact serves as a vessel for the exhibition's memory and message.
          </p>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-24">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onClick={() => setSelectedProduct(product)}
              className="group cursor-pointer"
            >
              <div className="aspect-square bg-white mb-6 overflow-hidden">
                <ImageWithFallback
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="space-y-3">
                <div>
                  <div className="text-sm text-muted-foreground mb-2">
                    {product.category}
                  </div>
                  <h3 className="text-3xl font-serif tracking-tight mb-2">
                    {product.name}
                  </h3>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  {product.description}
                </p>
                <motion.button
                  whileHover={{ x: 10 }}
                  className="flex items-center gap-2 text-accent border-b border-accent pb-1 mt-4"
                >
                  Learn More
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Availability Note */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl pt-20 border-t border-foreground/10"
        >
          <h2 className="font-serif text-4xl mb-6 tracking-tight">Availability</h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            All artifacts are available at exhibition venues during the voyage. For inquiries
            about bulk orders for educational institutions or community organizations, please
            contact us directly.
          </p>
          <motion.a
            href="/contact"
            whileHover={{ x: 10 }}
            className="inline-flex items-center gap-2 text-accent border-b border-accent pb-1"
          >
            Contact Us
          </motion.a>
        </motion.section>

        {/* Product Detail Modal */}
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProduct(null)}
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-6 overflow-y-auto"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 my-auto"
            >
              <div className="aspect-square bg-white">
                <ImageWithFallback
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="text-white space-y-8 flex flex-col justify-center">
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="self-end text-white hover:text-accent transition-colors"
                >
                  <X size={32} />
                </button>

                <div>
                  <div className="text-sm text-white/60 mb-2">{selectedProduct.category}</div>
                  <h2 className="font-serif text-5xl mb-6 tracking-tight">
                    {selectedProduct.name}
                  </h2>
                  <p className="text-lg text-white/80 leading-relaxed">
                    {selectedProduct.description}
                  </p>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xl border-b border-white/20 pb-2">Details</h3>
                  {Object.entries(selectedProduct.details).map(([key, value]) => (
                    <div key={key} className="grid grid-cols-3 gap-4">
                      <div className="text-sm text-white/60 capitalize">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </div>
                      <div className="col-span-2 text-sm">{value}</div>
                    </div>
                  ))}
                </div>

                <div>
                  <h3 className="text-xl border-b border-white/20 pb-2 mb-4">Concept</h3>
                  <p className="text-white/80 leading-relaxed">
                    {selectedProduct.concept}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/20">
                  <p className="text-white/60">{selectedProduct.price}</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
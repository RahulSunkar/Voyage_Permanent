import { motion } from 'motion/react';
import { Mail, MapPin, Send } from 'lucide-react';

export function Contact() {
  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <h1 className="font-serif text-6xl md:text-8xl mb-8 tracking-tight">Contact</h1>
          <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
            We welcome conversations about collaboration, hosting the exhibition,
            contributing your story, or partnering with the project.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-12"
          >
            <section>
              <h2 className="font-serif text-4xl mb-8 tracking-tight">Get in Touch</h2>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <Mail className="w-6 h-6 mt-1 text-accent" />
                  <div>
                    <h3 className="mb-2">Email</h3>
                    <a
                      href="mailto:info@voyagepermanent.art"
                      className="text-muted-foreground hover:text-accent transition-colors"
                    >
                      info@voyagepermanent.art
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 mt-1 text-accent" />
                  <div>
                    <h3 className="mb-2">Current Exhibition</h3>
                    <p className="text-muted-foreground">
                      MASP - São Paulo Museum of Art
                      <br />
                      Avenida Paulista, 1578
                      <br />
                      São Paulo, Brazil
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <h2 className="font-serif text-3xl mb-6 tracking-tight">
                Ways to Collaborate
              </h2>
              
              <div className="space-y-6">
                <div className="border-l-2 border-accent pl-6">
                  <h3 className="mb-2">Host the Exhibition</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Bring Voyage Permanent to your city. We work with museums, galleries,
                    and community spaces to create site-specific iterations.
                  </p>
                </div>

                <div className="border-l-2 border-accent pl-6">
                  <h3 className="mb-2">Share Your Story</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Contribute your voice to the ongoing collection. All participation is
                    voluntary and collaborative.
                  </p>
                </div>

                <div className="border-l-2 border-accent pl-6">
                  <h3 className="mb-2">Partner with Us</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We welcome partnerships with organizations working on migration,
                    memory, labor rights, and cultural production.
                  </p>
                </div>

                <div className="border-l-2 border-accent pl-6">
                  <h3 className="mb-2">Support the Work</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Learn about ways to support the exhibition and the communities
                    involved in its creation.
                  </p>
                </div>
              </div>
            </section>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <form className="space-y-6 bg-muted/30 p-8 lg:p-12">
              <h2 className="font-serif text-3xl mb-8 tracking-tight">Send a Message</h2>

              <div>
                <label htmlFor="name" className="block mb-2 text-sm">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="w-full px-4 py-3 bg-background border border-foreground/10 focus:border-accent focus:outline-none transition-colors"
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block mb-2 text-sm">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="w-full px-4 py-3 bg-background border border-foreground/10 focus:border-accent focus:outline-none transition-colors"
                  required
                />
              </div>

              <div>
                <label htmlFor="subject" className="block mb-2 text-sm">
                  Subject
                </label>
                <select
                  id="subject"
                  name="subject"
                  className="w-full px-4 py-3 bg-background border border-foreground/10 focus:border-accent focus:outline-none transition-colors"
                  required
                >
                  <option value="">Select a subject</option>
                  <option value="hosting">Hosting the Exhibition</option>
                  <option value="story">Sharing a Story</option>
                  <option value="partnership">Partnership Inquiry</option>
                  <option value="support">Supporting the Work</option>
                  <option value="press">Press Inquiry</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block mb-2 text-sm">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  className="w-full px-4 py-3 bg-background border border-foreground/10 focus:border-accent focus:outline-none transition-colors resize-none"
                  required
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-foreground text-background py-4 flex items-center justify-center gap-2 hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                <Send className="w-5 h-5" />
                Send Message
              </motion.button>

              <p className="text-sm text-muted-foreground text-center">
                We aim to respond to all inquiries within 48 hours.
              </p>
            </form>
          </motion.div>
        </div>

        {/* Additional Information */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-32 pt-20 border-t border-foreground/10 max-w-4xl"
        >
          <h2 className="font-serif text-4xl mb-8 tracking-tight">Important Notes</h2>
          
          <div className="space-y-6 text-muted-foreground leading-relaxed">
            <p>
              <strong className="text-foreground">About Privacy:</strong> If you're sharing
              a personal story, we take consent and privacy seriously. You maintain full
              control over what is shared and how you are represented. Nothing is published
              without your explicit approval.
            </p>

            <p>
              <strong className="text-foreground">About Collaboration:</strong> We work on
              principles of partnership and mutual respect. All collaborations involve
              shared decision-making and fair compensation for time and contributions.
            </p>

            <p>
              <strong className="text-foreground">About Press:</strong> For press inquiries,
              please include your publication name and deadline. We can provide high-resolution
              images, artist statements, and curator interviews.
            </p>
          </div>
        </motion.section>
      </div>
    </div>
  );
}

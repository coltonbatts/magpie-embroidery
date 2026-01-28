export default function Contact() {
  return (
    <section
      id="contact"
      className="py-24 px-6 bg-dark-bg border-t border-accent-gold/10"
    >
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl text-accent-gold mb-4">
            Get in Touch
          </h2>
          <p className="text-dark-secondary max-w-xl mx-auto">
            Ready to collaborate? Have questions about commissions? I'd love to
            hear from you.
          </p>
        </div>

        {/* Contact methods */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Email */}
          <a
            href="mailto:kaitbatts@gmail.com"
            className="p-8 border border-accent-gold/30 hover:border-accent-gold/60 transition-all hover:bg-accent-gold/5 rounded-lg group"
          >
            <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">
              ✉️
            </div>
            <h3 className="font-serif text-xl text-accent-gold mb-2">Email</h3>
            <p className="text-dark-secondary hover:text-accent-gold transition-colors">
              kaitbatts@gmail.com
            </p>
            <p className="text-dark-secondary text-sm mt-2">
              For commissions, inquiries, and collaboration
            </p>
          </a>

          {/* Instagram */}
          <a
            href="https://instagram.com/magpie.embroidery"
            target="_blank"
            rel="noopener noreferrer"
            className="p-8 border border-accent-gold/30 hover:border-accent-gold/60 transition-all hover:bg-accent-gold/5 rounded-lg group"
          >
            <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">
              📸
            </div>
            <h3 className="font-serif text-xl text-accent-gold mb-2">
              Instagram
            </h3>
            <p className="text-dark-secondary hover:text-accent-gold transition-colors">
              @magpie.embroidery
            </p>
            <p className="text-dark-secondary text-sm mt-2">
              Follow for work-in-progress, new pieces, and behind-the-scenes
            </p>
          </a>
        </div>

        {/* Message form section */}
        <div className="bg-gradient-to-br from-accent-teal/10 to-accent-purple/10 border border-accent-gold/20 p-8 rounded-lg">
          <h3 className="font-serif text-2xl text-accent-gold mb-6">
            Quick Message
          </h3>

          <form className="space-y-4">
            <div>
              <label className="block text-dark-secondary text-sm font-medium mb-2">
                Name
              </label>
              <input
                type="text"
                placeholder="Your name"
                className="w-full bg-dark-bg border border-accent-gold/20 text-dark-text placeholder-dark-secondary px-4 py-2 focus:outline-none focus:border-accent-gold/50 transition-colors"
              />
            </div>

            <div>
              <label className="block text-dark-secondary text-sm font-medium mb-2">
                Email
              </label>
              <input
                type="email"
                placeholder="your@email.com"
                className="w-full bg-dark-bg border border-accent-gold/20 text-dark-text placeholder-dark-secondary px-4 py-2 focus:outline-none focus:border-accent-gold/50 transition-colors"
              />
            </div>

            <div>
              <label className="block text-dark-secondary text-sm font-medium mb-2">
                Message
              </label>
              <textarea
                placeholder="Tell me about your project..."
                rows={4}
                className="w-full bg-dark-bg border border-accent-gold/20 text-dark-text placeholder-dark-secondary px-4 py-2 focus:outline-none focus:border-accent-gold/50 transition-colors"
              />
            </div>

            <button className="w-full py-3 bg-accent-gold text-dark-bg font-medium hover:bg-accent-gold-light transition-colors">
              Send Message
            </button>

            <p className="text-dark-secondary text-xs text-center">
              Note: This is a static form. For now, please email directly at
              kaitbatts@gmail.com
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

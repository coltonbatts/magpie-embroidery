export default function Hero() {
  return (
    <section className="min-h-screen bg-dark-bg pt-24 px-6 flex flex-col justify-center items-center relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-96 h-96 bg-accent-gold rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-teal rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center animate-fade-in">
        <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl text-accent-gold mb-6 leading-tight">
          Magpie Embroidery
        </h1>

        <p className="text-lg sm:text-xl text-dark-secondary mb-4 max-w-2xl mx-auto leading-relaxed">
          Intimate fiber art exploring vulnerability, humor, and cultural
          humility
        </p>

        <p className="text-sm uppercase tracking-widest text-accent-gold/70 mb-12">
          Bespoke Embroidery & Mixed Media
        </p>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="#work"
            className="px-8 py-3 bg-accent-gold text-dark-bg font-medium hover:bg-accent-gold-light transition-colors"
          >
            View Work
          </a>
          <a
            href="#contact"
            className="px-8 py-3 border border-accent-gold text-accent-gold font-medium hover:bg-accent-gold/10 transition-colors"
          >
            Commission
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg
          className="w-6 h-6 text-accent-gold"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </section>
  );
}

export default function Services() {
  const services = [
    {
      icon: "✨",
      title: "Custom Commissions",
      description:
        "Work with me to bring your vision to life. From concept to completion, we collaborate to create a piece that resonates with your story and aesthetic.",
    },
    {
      icon: "🎨",
      title: "Mixed Media Projects",
      description:
        "Explore embroidery beyond traditional boundaries. Combine fibers with paint, dried flowers, wire, and upcycled materials for a truly unique creation.",
    },
    {
      icon: "👗",
      title: "Wearable Art",
      description:
        "Commission embroidered pieces for clothing—jackets, shirts, or accessories. Wearable storytelling that carries meaning with every wear.",
    },
    {
      icon: "🖼️",
      title: "Gallery & Installation",
      description:
        "Large-scale pieces designed for exhibition. Architectural embroidery that transforms spaces and invites contemplation.",
    },
  ];

  return (
    <section
      id="services"
      className="py-24 px-6 bg-dark-bg border-t border-accent-gold/10"
    >
      <div className="max-w-5xl mx-auto">
        <h2 className="font-serif text-4xl md:text-5xl text-accent-gold mb-4">
          Services
        </h2>
        <p className="text-dark-secondary mb-16 max-w-2xl">
          Every commission is an opportunity for deep collaboration. I work with
          clients to create work that honors both their vision and my artistic
          practice.
        </p>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="p-8 border border-accent-gold/20 hover:border-accent-gold/50 transition-colors group"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h3 className="font-serif text-xl text-accent-gold mb-3">
                {service.title}
              </h3>
              <p className="text-dark-secondary text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* Process section */}
        <div className="bg-gradient-to-br from-accent-teal/10 to-accent-purple/10 border border-accent-gold/20 p-8 rounded-lg">
          <h3 className="font-serif text-2xl text-accent-gold mb-6">
            Commission Process
          </h3>

          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accent-gold/20 flex items-center justify-center text-accent-gold font-serif font-bold">
                1
              </div>
              <div>
                <h4 className="font-medium text-dark-text mb-1">Consultation</h4>
                <p className="text-dark-secondary text-sm">
                  Initial conversation to discuss your vision, timeline, and
                  budget.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accent-gold/20 flex items-center justify-center text-accent-gold font-serif font-bold">
                2
              </div>
              <div>
                <h4 className="font-medium text-dark-text mb-1">Design</h4>
                <p className="text-dark-secondary text-sm">
                  I create initial design concepts and mood boards for your
                  feedback and collaboration.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accent-gold/20 flex items-center justify-center text-accent-gold font-serif font-bold">
                3
              </div>
              <div>
                <h4 className="font-medium text-dark-text mb-1">Creation</h4>
                <p className="text-dark-secondary text-sm">
                  I begin the embroidery work with regular progress updates. You
                  have input throughout.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accent-gold/20 flex items-center justify-center text-accent-gold font-serif font-bold">
                4
              </div>
              <div>
                <h4 className="font-medium text-dark-text mb-1">Completion</h4>
                <p className="text-dark-secondary text-sm">
                  Final piece delivered with care. Professional photographs and
                  documentation included.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

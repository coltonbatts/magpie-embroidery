export default function About() {
  return (
    <section
      id="about"
      className="py-24 px-6 bg-dark-bg border-t border-accent-gold/10"
    >
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div className="animate-slide-up">
            <h2 className="font-serif text-4xl md:text-5xl text-accent-gold mb-8">
              About the Work
            </h2>

            <div className="space-y-6 text-dark-secondary leading-relaxed">
              <p>
                My work as Magpie Embroidery weaves a rich tapestry of
                femininity, humor, and cultural humility into fiber arts.
                Drawing from my deep appreciation for psychology and social
                work, I explore the intricacies of the human condition with a
                unique blend of sensitivity and wit.
              </p>

              <p>
                I often delve into dark and complex themes, addressing
                vulnerability, resilience, and the unspoken, while balancing
                these heavy subjects with delicate details that invite
                reflection and connection. I celebrate the power of
                contradictions in my art: strength in fragility, beauty in
                imperfection, and laughter in sorrow.
              </p>

              <p>
                Through embroidery, I transform traditionally feminine crafts
                into a medium for profound storytelling, blending softness with
                raw emotional depth. Humor—sometimes cheeky, sometimes
                sardonic—is a key element, serving as a bridge to connect with
                difficult topics in an approachable way.
              </p>

              <p>
                Cultural humility is central to my practice. I embrace the
                diverse narratives that shape our shared humanity, incorporating
                layered symbolism to honor the stories of others. This reflects
                my belief in the importance of listening and learning, values
                deeply rooted in my background in clinical social work.
              </p>

              <p>
                I love pushing the boundaries of fiber arts by experimenting
                with mixed media—combining embroidery with dried flowers, paint,
                upcycled clothing, and wire to challenge conventions of my craft
                and invite viewers to see fiber art in a new light.
              </p>
            </div>
          </div>

          {/* Visual Element */}
          <div className="relative">
            <div className="bg-gradient-to-br from-accent-teal/20 to-accent-purple/20 aspect-square rounded-2xl border border-accent-gold/20 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl text-accent-gold/30 mb-4">🪡</div>
                <p className="text-dark-secondary text-sm">
                  Each piece is a testament to innovation and storytelling
                  through texture and form.
                </p>
              </div>
            </div>

            {/* Accent shapes */}
            <div className="absolute -top-8 -right-8 w-32 h-32 border border-accent-gold/10 rounded-full" />
            <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-accent-rose/5 rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
}

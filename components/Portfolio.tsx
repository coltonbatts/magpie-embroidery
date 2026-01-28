"use client";

import { useState } from "react";
import Image from "next/image";

export default function Portfolio() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const pieces = [
    {
      id: 1,
      title: "Whispers of Resilience",
      category: "Mixed Media",
      description: "Embroidery with dried flowers and metallic thread",
      color: "from-accent-teal to-accent-purple",
    },
    {
      id: 2,
      title: "Fragility & Strength",
      category: "Fine Embroidery",
      description: "Silk thread on linen with gold accents",
      color: "from-accent-rose to-accent-gold",
    },
    {
      id: 3,
      title: "Untold Stories",
      category: "Mixed Media",
      description: "Embroidery on upcycled fabric with wire",
      color: "from-accent-purple to-accent-rose",
    },
    {
      id: 4,
      title: "Beauty in Darkness",
      category: "Fine Embroidery",
      description: "Dark threads with metallic embellishments",
      color: "from-accent-gold to-accent-teal",
    },
  ];

  return (
    <section
      id="work"
      className="py-24 px-6 bg-dark-bg border-t border-accent-gold/10"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="font-serif text-4xl md:text-5xl text-accent-gold mb-4">
            Portfolio
          </h2>
          <p className="text-dark-secondary max-w-2xl">
            A selection of recent work showcasing the intersection of technical
            precision and emotional depth. Each piece tells a story.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {pieces.map((piece, idx) => (
            <div
              key={piece.id}
              className="group cursor-pointer animate-slide-up"
              style={{ animationDelay: `${idx * 100}ms` }}
              onMouseEnter={() => setHoveredId(piece.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Image placeholder with gradient */}
              <div
                className={`relative aspect-square mb-6 rounded-lg overflow-hidden bg-gradient-to-br ${piece.color} border border-accent-gold/20 group-hover:border-accent-gold/50 transition-all duration-300`}
              >
                {/* Placeholder for actual embroidery image */}
                <div className="w-full h-full flex items-center justify-center bg-dark-bg/50">
                  <div className="text-center">
                    <div className="text-6xl mb-4 opacity-30">🪡</div>
                    <p className="text-dark-secondary text-sm">
                      {piece.title}
                    </p>
                  </div>
                </div>

                {/* Hover overlay */}
                {hoveredId === piece.id && (
                  <div className="absolute inset-0 bg-dark-bg/80 flex flex-col justify-end p-6 animate-fade-in">
                    <p className="text-accent-gold text-sm font-medium mb-2">
                      {piece.category}
                    </p>
                    <p className="text-dark-text text-sm">{piece.description}</p>
                  </div>
                )}
              </div>

              {/* Content */}
              <h3 className="font-serif text-2xl text-dark-text mb-2">
                {piece.title}
              </h3>
              <p className="text-dark-secondary text-sm">{piece.category}</p>
            </div>
          ))}
        </div>

        {/* Footer note */}
        <div className="mt-16 pt-12 border-t border-accent-gold/10 text-center">
          <p className="text-dark-secondary text-sm max-w-2xl mx-auto">
            High-resolution images of each piece available upon request. Each
            work is photographed to capture the texture and dimensionality of
            the embroidery.
          </p>
        </div>
      </div>
    </section>
  );
}

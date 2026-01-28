export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark-bg border-t border-accent-gold/10 py-12 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* Brand */}
          <div>
            <h3 className="font-serif text-lg text-accent-gold mb-2">
              Magpie Embroidery
            </h3>
            <p className="text-dark-secondary text-sm">
              Intimate fiber art exploring vulnerability, humor, and cultural
              humility.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-dark-text font-medium mb-4 text-sm uppercase tracking-widest">
              Navigation
            </h4>
            <nav className="space-y-2">
              <a
                href="#about"
                className="text-dark-secondary hover:text-accent-gold transition-colors text-sm"
              >
                About
              </a>
              <br />
              <a
                href="#work"
                className="text-dark-secondary hover:text-accent-gold transition-colors text-sm"
              >
                Work
              </a>
              <br />
              <a
                href="#services"
                className="text-dark-secondary hover:text-accent-gold transition-colors text-sm"
              >
                Services
              </a>
              <br />
              <a
                href="#contact"
                className="text-dark-secondary hover:text-accent-gold transition-colors text-sm"
              >
                Contact
              </a>
            </nav>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-dark-text font-medium mb-4 text-sm uppercase tracking-widest">
              Connect
            </h4>
            <div className="space-y-2">
              <a
                href="mailto:kaitbatts@gmail.com"
                className="text-dark-secondary hover:text-accent-gold transition-colors text-sm block"
              >
                Email
              </a>
              <a
                href="https://instagram.com/magpie.embroidery"
                target="_blank"
                rel="noopener noreferrer"
                className="text-dark-secondary hover:text-accent-gold transition-colors text-sm block"
              >
                Instagram
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-accent-gold/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-dark-secondary text-xs text-center md:text-left">
            © {currentYear} Magpie Embroidery. All rights reserved.
          </p>
          <p className="text-dark-secondary text-xs">
            Hand-crafted with care and intention
          </p>
        </div>
      </div>
    </footer>
  );
}

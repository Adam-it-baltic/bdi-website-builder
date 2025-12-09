const Footer = () => {
  return (
    <footer className="py-12 bg-background border-t border-border">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <span className="text-2xl font-bold font-display text-primary">BDI</span>
            <span className="text-sm text-muted-foreground">
              Baltic Digital Institute
            </span>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">
              Polityka prywatności
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              Regulamin
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              Kontakt
            </a>
          </nav>

          {/* Copyright */}
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Baltic Digital Institute. Wszelkie prawa zastrzeżone.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

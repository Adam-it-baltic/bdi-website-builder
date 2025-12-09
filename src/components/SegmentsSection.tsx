import { ArrowRight, Building2, Users, User } from "lucide-react";

const SegmentsSection = () => {
  const segments = [
    {
      icon: Building2,
      eyebrow: "Strategia + governance + B+R",
      title: "Dla Korporacji",
      description: "Zamieniamy przepaść wdrożeniową AI w przewagę rynkową. Partner strategiczny C-level: model B+R jako usługa, AI Governance i Akademia Liderów.",
      href: "#korporacje",
    },
    {
      icon: Users,
      eyebrow: "Cyfrowy Opiekun",
      title: "Dla MŚP",
      description: "Przełamujemy cykl paraliżu (brak czasu/kompetencji/zasobów). Grant-to-subscription, szybkie automatyzacje i odporność na NIS2.",
      href: "#msp",
    },
    {
      icon: User,
      eyebrow: "Nawigator Kariery 4.0",
      title: "Dla Klientów Indywidualnych",
      description: "Certyfikowane ścieżki kariery z dofinansowaniem BUR/BGK. Od operatora narzędzi do architekta procesów — meta-kompetencje odporne na automatyzację.",
      href: "#indywidualni",
    },
  ];

  return (
    <section id="oferta" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <span className="text-sm font-medium text-primary uppercase tracking-wider">
            Trzy pola
          </span>
          <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-bold font-display text-foreground">
            Precyzyjnie adresujemy kluczowe segmenty
          </h2>
          <p className="mt-6 text-muted-foreground max-w-2xl mx-auto text-lg">
            Diagnozujemy i dowozimy wartość w trzech obszarach: korporacje, MŚP i profesjonaliści. 
            Każdy segment ma dedykowaną propozycję wartości.
          </p>
        </div>

        {/* Segment Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {segments.map((segment, index) => (
            <a
              key={segment.title}
              href={segment.href}
              className="group relative p-8 rounded-2xl card-gradient border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Eyebrow */}
              <span className="text-xs font-medium text-primary uppercase tracking-wider">
                {segment.eyebrow}
              </span>

              {/* Title */}
              <h3 className="mt-4 text-2xl font-bold font-display text-foreground group-hover:text-primary transition-colors">
                {segment.title}
              </h3>

              {/* Description */}
              <p className="mt-4 text-muted-foreground leading-relaxed">
                {segment.description}
              </p>

              {/* Arrow */}
              <div className="mt-6 flex items-center text-primary">
                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </div>

              {/* Icon decoration */}
              <div className="absolute top-8 right-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <segment.icon className="w-16 h-16 text-primary" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SegmentsSection;

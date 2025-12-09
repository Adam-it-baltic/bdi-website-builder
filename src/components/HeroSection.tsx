import { Button } from "@/components/ui/button";
import ProjectBadges from "./ProjectBadges";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex flex-col justify-center pt-20 lg:pt-24 pb-12 hero-gradient overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Project Badges */}
        <div className="mb-12">
          <ProjectBadges />
        </div>

        {/* Main Hero Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-fade-in">
            {/* Tag */}
            <div className="inline-block">
              <span className="px-4 py-2 text-xs font-medium uppercase tracking-wider text-primary bg-primary/10 rounded-full border border-primary/20">
                Arbiter Jakości • Nawigator Transformacji
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-display leading-tight text-foreground">
              Twój Nawigator w Erze AI.{" "}
              <span className="text-gradient">Architekci Cyfrowej Odporności</span>
            </h1>

            {/* Description */}
            <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
              Żyjemy w czasach „podwójnego imperatywu": presji na wdrażanie AI i jednoczesnej 
              eskalacji cyberzagrożeń oraz wymogów regulacyjnych (NIS2, AI Act). Baltic Digital 
              Institute łączy te światy – jako niezależny Arbiter Jakości i Nawigator Transformacji Cyfrowej.
            </p>

            <p className="text-muted-foreground">
              Przekształcamy ryzyko w przewagę: strategia, governance, kompetencje i automatyzacja 
              w jednym, powtarzalnym systemie operacyjnym.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="hero" size="xl" asChild>
                <a href="#oferta">Odkryj nasze rozwiązania</a>
              </Button>
              <Button variant="hero-outline" size="xl" asChild>
                <a href="#kontakt">Umów konsultację</a>
              </Button>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="relative hidden lg:block animate-slide-in-right" style={{ animationDelay: "0.3s" }}>
            <div className="relative aspect-square max-w-lg mx-auto">
              {/* Decorative circles */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-80 h-80 rounded-full border border-primary/20 animate-pulse" />
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-60 h-60 rounded-full border border-primary/30" />
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-40 h-40 rounded-full bg-primary/10 glow-primary" />
              </div>
              
              {/* Floating text elements */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                <span className="text-6xl font-display font-bold text-foreground/10">Hero</span>
                <p className="text-sm text-muted-foreground mt-2">Od chaosu do odporności</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

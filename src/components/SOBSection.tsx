import { Database, Zap, UserCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

const SOBSection = () => {
  const principles = [
    {
      icon: Database,
      title: "Jedno źródło prawdy (SSOT)",
      description: "Eliminujemy chaos informacyjny. ClickUp dla zadań, Google Drive dla wiedzy, Supabase dla danych - każde info ma swój autorytatywny dom.",
    },
    {
      icon: Zap,
      title: "Automatyzacja i orkiestracja (API-first)",
      description: "n8n jako centralny układ nerwowy, własna Cyfrowa Siła Robocza (agenci AI) i projektowanie procesów w modelu przedsiębiorstwa agentowego.",
    },
    {
      icon: UserCheck,
      title: "Człowiek w pętli",
      description: "Automatyzacja wzmacnia, a nie zastępuje ludzi. Eksperci podejmują kluczowe decyzje, zarządzają wyjątkami i domykają audytowalną kontrolę.",
    },
  ];

  return (
    <section className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <span className="text-sm font-medium text-primary uppercase tracking-wider">
            System operacyjny BDI
          </span>
          <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-bold font-display text-foreground">
            Filozofia Systemu Operacyjnego Baltic (SOB)
          </h2>
          <p className="mt-6 text-muted-foreground max-w-3xl mx-auto text-lg">
            Nasza skuteczność nie jest przypadkiem. The BDI Way to hybrydowy system operacyjny, 
            który łączy ekstremalną efektywność z pełną kontrolą. Operujemy w modelu przedsiębiorstwa 
            agentowego: procedury, automatyzacje i audytowalna wiedza w jednym miejscu.
          </p>
          <div className="mt-8">
            <Button variant="outline" size="lg" asChild>
              <a href="#sob">Poznaj SOB</a>
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {principles.map((principle, index) => (
            <div
              key={principle.title}
              className="p-8 rounded-2xl bg-card border border-border animate-fade-in"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                <principle.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold font-display text-foreground mb-4">
                {principle.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {principle.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SOBSection;
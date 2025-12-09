import { useState } from "react";
import { ChevronDown, ChevronUp, CheckCircle } from "lucide-react";

const AboutSection = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const features = [
    "ClickUp, Google Drive i Supabase jako jedno źródło prawdy dla operacji i danych.",
    "Automatyzacje i orkiestracja procesów przez n8n i własnych agentów AI.",
    "Human-in-the-loop: ludzie wzmacniają automatyzację, podejmując kluczowe decyzje.",
  ];

  return (
    <section id="o-nas" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto animate-fade-in">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-display text-foreground mb-8 leading-tight">
            Baltic Digital Institute: Twoje Centrum AI i Cyberbezpieczeństwa w Regionie Morza Bałtyckiego
          </h2>

          <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p>
              Baltic Digital Institute z siedzibą w Gdańsku to wiodący ośrodek kompetencji 
              w dziedzinie AI i cyberbezpieczeństwa. Specjalizujemy się w kompleksowej 
              transformacji cyfrowej: strategiczne doradztwo, audyty gotowości na NIS2 
              i wsparcie wdrażania AI Act.
            </p>

            <p>
              Jako Nawigator Transformacji Cyfrowej i Arbiter Jakości działamy dla biznesu 
              (MŚP i korporacje) oraz sektora publicznego. Dostarczamy szkolenia AI, certyfikowane 
              ścieżki kariery, usługi badawcze (Baltic AI & Cyber Lab) i niezależną certyfikację (BDI Cert).
            </p>

            {/* Expandable Content */}
            <div className={`overflow-hidden transition-all duration-500 ${isExpanded ? "max-h-96" : "max-h-0"}`}>
              <div className="pt-6 space-y-6">
                <p>
                  Nasze podejście opiera się na Systemie Operacyjnym Baltic (SOB) – modelu 
                  „Przedsiębiorstwa Agentowego", który gwarantuje efektywność i audytowalność 
                  (ISO 9001). Zamiast chaosu operacyjnego stawiamy na ustrukturyzowany porządek.
                </p>

                <p>
                  Geneza SOB wyrasta z osobistych strategii produktywności opartych na zasadzie 
                  „Eksternalizuj wszystko". Przenieśliśmy ten model na całą organizację, aby 
                  zwalczać chaos, budować odporność i konsekwentnie dowozić wyniki.
                </p>

                {/* Feature List */}
                <ul className="space-y-3 pt-4">
                  {features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                      <span className="text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Toggle Button */}
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-medium"
            >
              {isExpanded ? (
                <>
                  Zwiń <ChevronUp className="w-5 h-5" />
                </>
              ) : (
                <>
                  Zobacz więcej <ChevronDown className="w-5 h-5" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

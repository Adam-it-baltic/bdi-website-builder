import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const benefits = [
    "Krótki brief → rekomendacja ścieżki współpracy.",
    "Możliwość dofinansowania (BUR/BGK/granty) w modelu grant-to-subscription.",
    "Transparentny plan wdrożenia i harmonogram.",
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Wiadomość wysłana!",
      description: "Skontaktujemy się z Tobą wkrótce.",
    });
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="kontakt" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12 animate-fade-in">
            <span className="text-sm font-medium text-primary uppercase tracking-wider">
              Porozmawiajmy
            </span>
            <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-bold font-display text-foreground">
              Zacznij budować cyfrową odporność
            </h2>
            <p className="mt-6 text-muted-foreground text-lg max-w-2xl mx-auto">
              Opowiedz nam o swoim wyzwaniu – dobierzemy właściwą ścieżkę: strategia, 
              automatyzacje, szkolenia albo finansowanie. Odezwiemy się z konkretną 
              propozycją kolejnych kroków.
            </p>
          </div>

          {/* Benefits */}
          <ul className="flex flex-col md:flex-row justify-center gap-6 mb-12">
            {benefits.map((benefit, index) => (
              <li
                key={index}
                className="flex items-center gap-2 text-muted-foreground animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-sm">{benefit}</span>
              </li>
            ))}
          </ul>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="bg-card border border-border rounded-2xl p-8 md:p-12 shadow-lg animate-fade-in"
            style={{ animationDelay: "0.3s" }}
          >
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium text-foreground">
                  Imię i nazwisko
                </label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Jan Kowalski"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="bg-background border-border"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-foreground">
                  E-mail
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="jan@firma.pl"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="bg-background border-border"
                />
              </div>
            </div>

            <div className="space-y-2 mb-8">
              <label htmlFor="message" className="text-sm font-medium text-foreground">
                Wiadomość
              </label>
              <Textarea
                id="message"
                placeholder="Opisz swoje wyzwanie lub pytanie..."
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
                className="bg-background border-border resize-none"
              />
            </div>

            <Button type="submit" variant="hero" size="xl" className="w-full md:w-auto">
              Wyślij wiadomość
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

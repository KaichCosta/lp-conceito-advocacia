import { Building2, Lightbulb, Home, Scale } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const specialties = [
  {
    icon: Building2,
    title: "Direito Corporativo",
    description:
      "Assessoria jurídica completa para empresas, desde a constituição até operações de M&A e reestruturações societárias.",
  },
  {
    icon: Lightbulb,
    title: "Propriedade Intelectual",
    description:
      "Proteção de marcas, patentes, direitos autorais e segredos comerciais com estratégias personalizadas.",
  },
  {
    icon: Home,
    title: "Direito Imobiliário",
    description:
      "Transações imobiliárias, regularização fundiária, contratos de locação e questões condominiais.",
  },
  {
    icon: Scale,
    title: "Contencioso",
    description:
      "Representação em litígios civis, comerciais e trabalhistas com foco em resultados efetivos.",
  },
];

const Specialties = () => {
  return (
    <section id="especialidades" className="py-24 bg-secondary">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-accent font-medium text-sm uppercase tracking-widest mb-4 block">
            Áreas de Atuação
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
            Expertise em Diversas Áreas do Direito
          </h2>
          <p className="text-muted-foreground font-sans">
            Combinamos conhecimento técnico aprofundado com uma abordagem
            estratégica para oferecer soluções jurídicas de excelência.
          </p>
        </div>

        {/* Specialties Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {specialties.map((specialty, index) => (
            <Card
              key={specialty.title}
              className="group bg-card hover:shadow-xl transition-all duration-300 border-border hover:border-accent/30 cursor-pointer"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-8">
                <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors duration-300">
                  <specialty.icon className="h-7 w-7 text-primary group-hover:text-accent transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-serif font-semibold text-card-foreground mb-3">
                  {specialty.title}
                </h3>
                <p className="text-muted-foreground text-sm font-sans leading-relaxed">
                  {specialty.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Specialties;

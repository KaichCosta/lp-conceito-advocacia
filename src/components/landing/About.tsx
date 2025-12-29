import { CheckCircle2 } from "lucide-react";

const features = [
  "Equipe multidisciplinar com expertise em diversas áreas",
  "Atendimento personalizado e confidencial",
  "Soluções jurídicas inovadoras e eficientes",
  "Compromisso com resultados mensuráveis",
];

const About = () => {
  return (
    <section id="sobre" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <div className="relative">
            <div className="aspect-[4/5] bg-primary rounded-lg overflow-hidden relative">
              {/* Placeholder for professional photo */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/80 to-navy-light flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-32 h-32 bg-white/10 rounded-full mx-auto mb-6 flex items-center justify-center">
                    <span className="text-5xl font-serif text-white/80">PA</span>
                  </div>
                  <p className="text-white/70 text-sm font-sans">
                    Espaço reservado para foto profissional
                  </p>
                </div>
              </div>
            </div>
            {/* Decorative Element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent/20 rounded-lg -z-10" />
            <div className="absolute -top-6 -left-6 w-24 h-24 border-2 border-accent/30 rounded-lg -z-10" />
          </div>

          {/* Content Side */}
          <div>
            <span className="text-accent font-medium text-sm uppercase tracking-widest mb-4 block">
              Sobre Nós
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-6">
              Tradição e Inovação a Serviço da Justiça
            </h2>
            <p className="text-muted-foreground font-sans mb-6 leading-relaxed">
              Fundado em 2004, o escritório Primos Advocacia nasceu com a missão
              de oferecer serviços jurídicos de excelência, combinando a
              tradição do direito com abordagens inovadoras para resolver os
              desafios legais mais complexos.
            </p>
            <p className="text-muted-foreground font-sans mb-8 leading-relaxed">
              Nossa equipe é composta por advogados altamente qualificados, com
              formação nas melhores instituições do país e experiência
              comprovada em casos de grande repercussão. Acreditamos que cada
              cliente merece atenção individualizada e estratégias jurídicas
              sob medida.
            </p>

            {/* Features List */}
            <ul className="space-y-4">
              {features.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                  <span className="text-foreground font-sans">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

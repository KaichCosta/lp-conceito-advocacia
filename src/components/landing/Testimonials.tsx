import { Quote, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    name: "Carlos Eduardo Silva",
    role: "CEO, TechBrasil S.A.",
    content:
      "A equipe da Primos Advocacia conduziu nossa reestruturação societária com maestria. Profissionalismo e atenção aos detalhes impecáveis.",
    rating: 5,
  },
  {
    name: "Ana Paula Mendes",
    role: "Empresária",
    content:
      "Depois de uma disputa imobiliária complexa, encontrei no escritório a segurança jurídica que precisava. Resultado excelente e atendimento humanizado.",
    rating: 5,
  },
  {
    name: "Roberto Oliveira",
    role: "Diretor Jurídico, Grupo Invest",
    content:
      "Trabalhamos juntos há mais de 5 anos em questões de propriedade intelectual. A expertise e dedicação da equipe são incomparáveis.",
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-primary">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-accent font-medium text-sm uppercase tracking-widest mb-4 block">
            Depoimentos
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">
            O Que Nossos Clientes Dizem
          </h2>
          <p className="text-white/70 font-sans">
            A confiança de nossos clientes é o nosso maior patrimônio. Conheça
            algumas histórias de sucesso.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={testimonial.name}
              className="bg-white/5 border-white/10 backdrop-blur-sm"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-8">
                <Quote className="h-10 w-10 text-accent/50 mb-6" />
                
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-accent text-accent"
                    />
                  ))}
                </div>

                <p className="text-white/90 font-sans leading-relaxed mb-6">
                  "{testimonial.content}"
                </p>

                <div className="border-t border-white/10 pt-6">
                  <div className="font-serif font-semibold text-white">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-white/60 font-sans">
                    {testimonial.role}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

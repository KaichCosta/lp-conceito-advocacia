import { Scale, Mail, Phone, MapPin, Linkedin, Instagram, Facebook } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const Footer = () => {
  return (
    <footer className="bg-foreground text-white">
      {/* Contact Form Section */}
      <div className="border-b border-white/10">
        <div className="container mx-auto px-4 py-16">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div>
              <h3 className="text-2xl font-serif font-bold mb-6">
                Entre em Contato
              </h3>
              <p className="text-white/70 font-sans mb-8 max-w-md">
                Estamos prontos para atender você. Agende uma consulta gratuita
                e conheça como podemos ajudar.
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center">
                    <Phone className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <div className="text-sm text-white/60 font-sans">Telefone</div>
                    <div className="font-medium">(11) 3456-7890</div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center">
                    <Mail className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <div className="text-sm text-white/60 font-sans">E-mail</div>
                    <div className="font-medium">contato@lexpartners.com.br</div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center">
                    <MapPin className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <div className="text-sm text-white/60 font-sans">Endereço</div>
                    <div className="font-medium">
                      Av. Paulista, 1000, 15º andar - São Paulo, SP
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white/5 rounded-lg p-8 backdrop-blur-sm">
              <h4 className="text-xl font-serif font-semibold mb-6">
                Envie sua Mensagem
              </h4>
              <form className="space-y-4">
                <Input
                  placeholder="Seu nome"
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-accent"
                />
                <Input
                  type="email"
                  placeholder="Seu e-mail"
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-accent"
                />
                <Textarea
                  placeholder="Assunto / Mensagem"
                  rows={4}
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-accent resize-none"
                />
                <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-medium">
                  Enviar Mensagem
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <Scale className="h-6 w-6 text-accent" />
            <span className="text-lg font-serif font-bold">Primos Advocacia</span>
          </div>

          {/* Links */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-white/60">
            <a href="#" className="hover:text-white transition-colors">
              Política de Privacidade
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Termos de Uso
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Código de Ética
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-accent/20 transition-colors"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href="#"
              className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-accent/20 transition-colors"
            >
              <Instagram className="h-5 w-5" />
            </a>
            <a
              href="#"
              className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-accent/20 transition-colors"
            >
              <Facebook className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div className="text-center text-sm text-white/40 mt-8 pt-8 border-t border-white/10">
          <p>© {new Date().getFullYear()} Primos Advocacia. Todos os direitos reservados. OAB/SP 12345.</p>
          <div className="flex items-center justify-center gap-2 mt-4">
            <span>Desenvolvido por</span>
            <a href="https://kodesistemas.com.br" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
              <img src="/images/kode-sistemas-logo.png" alt="Kode Sistemas" className="h-6 inline-block" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

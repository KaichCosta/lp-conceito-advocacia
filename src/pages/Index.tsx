import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import Specialties from "@/components/landing/Specialties";
import About from "@/components/landing/About";
import Testimonials from "@/components/landing/Testimonials";
import Footer from "@/components/landing/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Specialties />
        <About />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
};

export default Index;

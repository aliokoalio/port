import { Button } from "@/components/ui/button";

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-hero-gradient"></div>
      
      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="fade-in">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gradient">
            علي
          </h1>
          
          <h2 className="text-2xl md:text-4xl font-semibold mb-8 text-muted-foreground">
            مبرمج ومطوّر
          </h2>
          
          <p className="text-lg md:text-xl mb-12 max-w-2xl mx-auto text-muted-foreground leading-relaxed">
            أهلاً! أنا علي، مبرمج أُحب بناء حلول تقنية ذكية. أختص في تطوير التطبيقات والمواقع الحديثة باستخدام أحدث التقنيات.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg" 
              onClick={() => scrollToSection('projects')}
              className="bg-primary-gradient hover:shadow-primary text-primary-foreground font-semibold px-8 py-6 text-lg hover-glow"
            >
              استكشف أعمالي
            </Button>
            
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => scrollToSection('contact')}
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-6 text-lg hover-glow"
            >
              تواصل معي
            </Button>
          </div>
        </div>
      </div>
      
      {/* Floating elements for visual appeal */}
      <div className="absolute top-1/4 left-10 w-20 h-20 bg-primary/10 rounded-full blur-xl animate-pulse"></div>
      <div className="absolute bottom-1/4 right-10 w-32 h-32 bg-accent/10 rounded-full blur-xl animate-pulse delay-1000"></div>
    </section>
  );
};

export default Hero;
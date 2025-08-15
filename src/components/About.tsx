import { Card, CardContent } from "@/components/ui/card";

const About = () => {
  const skills = [
    "React & Next.js",
    "Node.js & Express",
    "Python & Django", 
    "JavaScript & TypeScript",
    "MongoDB & PostgreSQL",
    "Docker & Kubernetes"
  ];

  return (
    <section id="about" className="py-20 bg-card-gradient">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">من أنا</h2>
          <div className="w-24 h-1 bg-primary-gradient mx-auto mb-8"></div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="slide-in-right">
            <Card className="bg-card border-border shadow-card hover-glow">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-6 text-primary">رحلتي في البرمجة</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  بدأت رحلتي في عالم البرمجة منذ أكثر من 5 سنوات، وأحب تحويل الأفكار المعقدة إلى حلول بسيطة وعملية. 
                  أؤمن بقوة التكنولوجيا في تحسين حياة الناس وحل المشاكل الحقيقية.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  أختص في تطوير الواجهات الأمامية والخلفية، وأستمتع بتعلم التقنيات الجديدة ومواكبة التطورات في عالم البرمجة.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  هدفي هو بناء تطبيقات تتميز بالأداء العالي والتصميم الجميل والتجربة المستخدم المميزة.
                </p>
              </CardContent>
            </Card>
          </div>
          
          <div className="fade-in">
            <h3 className="text-2xl font-semibold mb-8 text-primary">المهارات التقنية</h3>
            <div className="grid grid-cols-2 gap-4">
              {skills.map((skill, index) => (
                <div 
                  key={index}
                  className="bg-secondary/50 backdrop-blur-sm rounded-lg p-4 text-center border border-border hover:border-primary hover:shadow-glow transition-all duration-300"
                >
                  <span className="text-foreground font-medium">{skill}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
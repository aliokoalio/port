import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";

// Import project images
import project1 from "@/assets/project1.jpg";
import project2 from "@/assets/project2.jpg";
import project3 from "@/assets/project3.jpg";

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "متجر إلكتروني متكامل",
      description: "منصة تجارة إلكترونية حديثة مع نظام دفع آمن وإدارة المخزون. مبني باستخدام React و Node.js مع قاعدة بيانات MongoDB.",
      image: project1,
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      liveUrl: "#",
      githubUrl: "#"
    },
    {
      id: 2,
      title: "تطبيق إدارة المهام",
      description: "تطبيق جوال لإدارة المهام والمشاريع مع إمكانيات التعاون الجماعي. يدعم الإشعارات والمزامنة السحابية.",
      image: project2,
      technologies: ["React Native", "Firebase", "Redux", "Node.js"],
      liveUrl: "#",
      githubUrl: "#"
    },
    {
      id: 3,
      title: "منصة البورتفوليو الإبداعي",
      description: "موقع شخصي لعرض الأعمال الإبداعية مع تصميم تفاعلي وأنيميشن متقدم. يتضمن نظام إدارة المحتوى.",
      image: project3,
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
      liveUrl: "#",
      githubUrl: "#"
    }
  ];

  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">المشاريع</h2>
          <div className="w-24 h-1 bg-primary-gradient mx-auto mb-8"></div>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            مجموعة من أحدث مشاريعي التي تعكس خبرتي في تطوير الحلول التقنية المبتكرة
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card 
              key={project.id} 
              className="bg-card border-border shadow-card hover-glow group overflow-hidden"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <div className="relative overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              
              <CardHeader>
                <CardTitle className="text-foreground group-hover:text-primary transition-colors">
                  {project.title}
                </CardTitle>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span 
                      key={tech}
                      className="bg-primary/10 text-primary px-2 py-1 rounded-md text-sm border border-primary/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex gap-3 pt-4">
                  <Button 
                    size="sm" 
                    variant="outline"
                    className="flex-1 border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                  >
                    <ExternalLink className="ml-2 h-4 w-4" />
                    مشاهدة المشروع
                  </Button>
                  <Button 
                    size="sm" 
                    variant="ghost"
                    className="text-muted-foreground hover:text-primary"
                  >
                    <Github className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
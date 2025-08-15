import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    toast({
      title: "تم إرسال الرسالة بنجاح!",
      description: "شكراً لك، سأرد عليك في أقرب وقت ممكن.",
    });
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      message: ''
    });
  };

  return (
    <section id="contact" className="py-20 bg-card-gradient">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">تواصل معي</h2>
          <div className="w-24 h-1 bg-primary-gradient mx-auto mb-8"></div>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            لديك مشروع مثير؟ أو تريد التعاون معي؟ لا تتردد في التواصل
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <div className="slide-in-right">
            <Card className="bg-card border-border shadow-card hover-glow h-full">
              <CardHeader>
                <CardTitle className="text-primary flex items-center gap-3">
                  <Mail className="h-6 w-6" />
                  معلومات التواصل
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-2 text-foreground">البريد الإلكتروني</h3>
                  <p className="text-muted-foreground">jeiwgvw@gmail.com</p>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold mb-2 text-foreground">التخصصات</h3>
                  <ul className="text-muted-foreground space-y-1">
                    <li>• تطوير تطبيقات الويب</li>
                    <li>• تطوير التطبيقات الجوالة</li>
                    <li>• استشارات تقنية</li>
                    <li>• تحليل وتصميم الأنظمة</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
          
          {/* Contact Form */}
          <div className="fade-in">
            <Card className="bg-card border-border shadow-card hover-glow">
              <CardHeader>
                <CardTitle className="text-primary">أرسل رسالة</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="name" className="text-foreground">الاسم</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="mt-2 bg-secondary/50 border-border focus:border-primary"
                      placeholder="اكتب اسمك هنا"
                      required
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="email" className="text-foreground">البريد الإلكتروني</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="mt-2 bg-secondary/50 border-border focus:border-primary"
                      placeholder="your.email@example.com"
                      required
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="message" className="text-foreground">الرسالة</Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      className="mt-2 bg-secondary/50 border-border focus:border-primary min-h-[120px] resize-none"
                      placeholder="اكتب رسالتك هنا..."
                      required
                    />
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="w-full bg-primary-gradient hover:shadow-primary text-primary-foreground font-semibold py-6 text-lg hover-glow"
                  >
                    <Send className="ml-2 h-5 w-5" />
                    إرسال الرسالة
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
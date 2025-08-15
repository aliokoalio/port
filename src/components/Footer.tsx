import { Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  return (
    <footer className="bg-background border-t border-border py-12">
      <div className="container mx-auto px-6">
        <div className="text-center space-y-6">
          {/* Logo and Name */}
          <div>
            <h3 className="text-3xl font-bold text-gradient mb-2">علي</h3>
            <p className="text-muted-foreground">مبرمج ومطوّر</p>
          </div>
          
          {/* Social Links */}
          <div className="flex justify-center">
            <Button
              variant="ghost"
              size="lg"
              className="text-muted-foreground hover:text-primary hover:bg-primary/10"
              asChild
            >
              <a 
                href="https://www.instagram.com/prvt1tt_alii?igsh=MXBsbnl0MXp4dGV1Mg==" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <Instagram className="h-5 w-5" />
                تابعني على Instagram
              </a>
            </Button>
          </div>
          
          {/* Quick Navigation */}
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            <a 
              href="#hero" 
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              الرئيسية
            </a>
            <a 
              href="#about" 
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              من أنا
            </a>
            <a 
              href="#projects" 
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              المشاريع
            </a>
            <a 
              href="#contact" 
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              تواصل معي
            </a>
          </div>
          
          {/* Copyright */}
          <div className="pt-8 border-t border-border">
            <p className="text-sm text-muted-foreground">
              © 2025 علي. جميع الحقوق محفوظة. من المغرب 🇲🇦
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
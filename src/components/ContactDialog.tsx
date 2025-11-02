import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Mail, Phone } from "lucide-react";
import { ReactNode } from "react";

interface ContactDialogProps {
  children: ReactNode;
  variant?: "default" | "hero" | "glass";
  className?: string;
  size?: "default" | "sm" | "lg";
}

const ContactDialog = ({ children, variant = "hero", className = "", size = "lg" }: ContactDialogProps) => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button 
          variant={variant} 
          className={`${className} hover:shadow-[0_0_40px_rgba(0,200,255,0.4)] hover:ring-2 hover:ring-primary transition-all duration-300`}
          size={size}
        >
          {children}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md glass-effect border-primary/30">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Get in Touch
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-6 py-4">
          <div className="flex items-center gap-4 p-4 rounded-lg bg-card/50 hover:bg-card/80 transition-colors">
            <div className="p-3 rounded-lg bg-gradient-to-r from-primary to-accent">
              <Mail className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Email</p>
              <a 
                href="mailto:loopquantum10@gmail.com" 
                className="text-foreground hover:text-primary transition-colors font-medium"
              >
                loopquantum10@gmail.com
              </a>
            </div>
          </div>
          
          <div className="flex items-center gap-4 p-4 rounded-lg bg-card/50 hover:bg-card/80 transition-colors">
            <div className="p-3 rounded-lg bg-gradient-to-r from-primary to-accent">
              <Phone className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Phone</p>
              <a 
                href="tel:+91 70112 78965" 
                className="text-foreground hover:text-primary transition-colors font-medium"
              >
                +91 70112 78965
              </a>
              <br/>
              <a 
                href="tel:+91 73033 14962" 
                className="text-foreground hover:text-primary transition-colors font-medium"
              >
                +91 73033 14962
              </a>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ContactDialog;

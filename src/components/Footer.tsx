import { Link } from "react-router-dom";
import { Leaf, Mail, Phone, MapPin, Facebook, Instagram, Linkedin } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-muted border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="gradient-hero p-2 rounded-lg">
                <Leaf className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-gradient">Alpha</span>
            </Link>
            <p className="text-sm text-muted-foreground mb-4">
              Combating food waste by connecting local businesses with conscious consumers.
            </p>
            <div className="flex gap-3">
              <a href="#" className="p-2 hover:bg-background rounded-lg transition-smooth" aria-label="Facebook">
                <Facebook className="w-5 h-5 text-muted-foreground" />
              </a>
              <a href="#" className="p-2 hover:bg-background rounded-lg transition-smooth" aria-label="Instagram">
                <Instagram className="w-5 h-5 text-muted-foreground" />
              </a>
              <a href="#" className="p-2 hover:bg-background rounded-lg transition-smooth" aria-label="LinkedIn">
                <Linkedin className="w-5 h-5 text-muted-foreground" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/how-it-works" className="text-sm text-muted-foreground hover:text-primary transition-smooth">
                  How It Works
                </Link>
              </li>
              <li>
                <Link to="/partner" className="text-sm text-muted-foreground hover:text-primary transition-smooth">
                  For Partners
                </Link>
              </li>
              <li>
                <Link to="/consumer-app" className="text-sm text-muted-foreground hover:text-primary transition-smooth">
                  Consumer App
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-sm text-muted-foreground hover:text-primary transition-smooth">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold mb-4">Legal</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-smooth">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-smooth">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-smooth">
                  Cookie Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="w-4 h-4" />
                <a href="mailto:hello@alpha.com" className="hover:text-primary transition-smooth">
                  alpha@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="w-4 h-4" />
                <a href="tel:+1234567890" className="hover:text-primary transition-smooth">
                  9392988622
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 mt-0.5" />
                <span>hyd 500090 pragathi nagar</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>&copy; {currentYear} Alpha. All rights reserved. Built with 💚 for a sustainable future.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

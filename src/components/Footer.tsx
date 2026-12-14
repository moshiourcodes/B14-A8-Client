import Link from "next/link";

import { BookOpen, Mail, Phone, MapPin } from "lucide-react";

import { FaXTwitter, FaFacebookF, FaInstagram } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="w-full bg-background text-muted-foreground border-t border-border">
      
      <div className="max-w-[1600px] mx-auto px-6 sm:px-8 lg:px-16 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-16">
          
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-primary flex items-center justify-center">
                <BookOpen
                  size={24}
                  className="text-primary-foreground"
                  strokeWidth={2.2}
                />
              </div>

              <span className="text-foreground text-2xl font-bold tracking-tight">
                BookNook
              </span>
            </Link>

            <p className="text-sm leading-6 text-muted-foreground max-w-sm">
              A small neighbourhood library on the web. Share the books on your
              shelf and borrow the ones you have been meaning to read.
            </p>
          </div>

          
          <div className="space-y-5">
            <h3 className="text-xl font-bold text-foreground">Contact</h3>

            <div className="space-y-4">
              <a
                href="mailto:hello@booknook.app"
                className="flex items-center gap-3 text-sm text-muted-foreground hover:text-accent transition-colors"
              >
                <Mail size={19} />
                <span>hello@booknook.app</span>
              </a>

              <a
                href="tel:+8801700000000"
                className="flex items-center gap-3 text-sm text-muted-foreground hover:text-accent transition-colors"
              >
                <Phone size={19} />
                <span>+880 1234 567890</span>
              </a>

              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <MapPin size={19} />
                <span>20 library Lane, Dhaka</span>
              </div>
            </div>
          </div>

        
          <div className="space-y-5">
            <h3 className="text-xl font-bold text-foreground">Follow us</h3>

            <div className="flex items-center gap-4">
              {/* X */}
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on X"
                className="w-11 h-11 rounded-full bg-card flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300"
              >
                <FaXTwitter size={19} />
              </a>

              {/* Facebook */}
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on Facebook"
                className="w-11 h-11 rounded-full bg-card flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300"
              >
                <FaFacebookF size={18} />
              </a>

              {/* Instagram */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on Instagram"
                className="w-11 h-11 rounded-full bg-card flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300"
              >
                <FaInstagram size={19} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Section */}
      <div className="border-t border-border">
        <div className="max-w-[1600px] mx-auto px-6 py-6 text-center">
          <p className="text-sm text-muted-foreground">
            © 2026 BookNook. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

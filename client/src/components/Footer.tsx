import { Link } from "wouter";
import { Mail, Phone, MapPin } from "lucide-react";
import { SiLinkedin, SiTwitter, SiFacebook } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground font-bold text-sm">
                PS
              </div>
              <span className="font-semibold text-lg">PS Quality</span>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Leading provider of quality certification services and ISO training for businesses worldwide.
            </p>
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" className="hover-elevate" data-testid="button-social-linkedin">
                <SiLinkedin className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="hover-elevate" data-testid="button-social-twitter">
                <SiTwitter className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="hover-elevate" data-testid="button-social-facebook">
                <SiFacebook className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/"><a className="hover:text-foreground transition-colors" data-testid="link-iso-certification">ISO Certification</a></Link></li>
              <li><Link href="/"><a className="hover:text-foreground transition-colors" data-testid="link-quality-audit">Quality Audit</a></Link></li>
              <li><Link href="/"><a className="hover:text-foreground transition-colors" data-testid="link-training">Training Programs</a></Link></li>
              <li><Link href="/"><a className="hover:text-foreground transition-colors" data-testid="link-consulting">Consulting Services</a></Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Resources</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/blogs"><a className="hover:text-foreground transition-colors" data-testid="link-blog">Blog</a></Link></li>
              <li><Link href="/gallery"><a className="hover:text-foreground transition-colors" data-testid="link-gallery">Gallery</a></Link></li>
              <li><Link href="/"><a className="hover:text-foreground transition-colors" data-testid="link-case-studies">Case Studies</a></Link></li>
              <li><Link href="/"><a className="hover:text-foreground transition-colors" data-testid="link-faq">FAQ</a></Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span data-testid="text-email">info@psquality.com</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span data-testid="text-phone">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5" />
                <span data-testid="text-address">123 Quality Street, Suite 100<br />Business City, BC 12345</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground" data-testid="text-copyright">
              © 2025 PS Quality Certifications. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <Link href="/"><a className="hover:text-foreground transition-colors" data-testid="link-privacy">Privacy Policy</a></Link>
              <Link href="/"><a className="hover:text-foreground transition-colors" data-testid="link-terms">Terms of Service</a></Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

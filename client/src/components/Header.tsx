import { Moon, Sun, Menu, Phone, Mail, Facebook, Linkedin, ChevronDown, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "./ThemeProvider";
import { Link, useLocation } from "wouter";
import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const isActive = (path: string) => location === path;

  const services = [
    { label: "ISO 9001 - Quality Management", href: "/services/iso-9001" },
    { label: "ISO 14001 - Environmental Management", href: "/services/iso-14001" },
    { label: "ISO 45001 - Occupational Health & Safety", href: "/services/iso-45001" },
    { label: "ISO 27001 - Information Security", href: "/services/iso-27001" },
    { label: "NAAC Accreditation Advisory", href: "/services/naac" },
    { label: "NBA Accreditation Advisory", href: "/services/nba" },
  ];

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/blogs", label: "Blog" },
    { href: "/gallery", label: "Gallery" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-background">
      {/* Top Bar */}
      <div className="border-b bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="flex h-10 items-center justify-between text-sm">
            <div className="flex items-center gap-6">
              <a
                href="tel:04449591335"
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                data-testid="link-phone"
              >
                <Phone className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">044 4959 1335</span>
              </a>
              <a
                href="mailto:spqualitysystems@gmail.com"
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                data-testid="link-email"
              >
                <Mail className="h-3.5 w-3.5" />
                <span className="hidden md:inline">spqualitysystems@gmail.com</span>
              </a>
            </div>

            <div className="flex items-center gap-4">
              <a
                href="https://www.facebook.com/psqualitycertifications"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
                data-testid="link-facebook"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="https://www.linkedin.com/company/psqc/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
                data-testid="link-linkedin"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <Link href="/admin" data-testid="link-admin-top">
                <Button variant="ghost" size="sm" className="h-7 text-xs">
                  Admin
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-6">
          <div className="flex h-16 items-center justify-between">
            <Link href="/" className="flex items-center space-x-2" data-testid="link-home">
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary text-primary-foreground font-bold text-base">
                  PS
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-base leading-tight">
                    PS Quality
                  </span>
                  <span className="text-xs text-muted-foreground leading-tight">
                    Certifications
                  </span>
                </div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href} data-testid={`link-${link.label.toLowerCase()}`}>
                  <Button
                    variant={isActive(link.href) ? "secondary" : "ghost"}
                    size="sm"
                    className="hover-elevate"
                  >
                    {link.label}
                  </Button>
                </Link>
              ))}

              {/* Services Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="hover-elevate"
                    data-testid="button-services-dropdown"
                  >
                    Services
                    <ChevronDown className="ml-1 h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-72">
                  {services.map((service) => (
                    <Link key={service.href} href={service.href}>
                      <DropdownMenuItem
                        className="cursor-pointer"
                        data-testid={`dropdown-${service.label.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        {service.label}
                      </DropdownMenuItem>
                    </Link>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </nav>

            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                data-testid="button-theme-toggle"
                className="hover-elevate"
              >
                {theme === "light" ? (
                  <Moon className="h-5 w-5" />
                ) : (
                  <Sun className="h-5 w-5" />
                )}
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden hover-elevate"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                data-testid="button-mobile-menu"
              >
                {mobileMenuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b bg-background">
          <div className="container mx-auto px-6 py-4">
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  data-testid={`link-mobile-${link.label.toLowerCase()}`}
                >
                  <Button
                    variant={isActive(link.href) ? "secondary" : "ghost"}
                    className="w-full justify-start hover-elevate"
                  >
                    {link.label}
                  </Button>
                </Link>
              ))}

              {/* Mobile Services Menu */}
              <div className="border-t pt-2 mt-2">
                <Button
                  variant="ghost"
                  className="w-full justify-between hover-elevate"
                  onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                  data-testid="button-mobile-services"
                >
                  Services
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileServicesOpen ? "rotate-180" : ""
                    }`}
                  />
                </Button>
                {mobileServicesOpen && (
                  <div className="pl-4 mt-2 space-y-1">
                    {services.map((service) => (
                      <Link
                        key={service.href}
                        href={service.href}
                        onClick={() => {
                          setMobileMenuOpen(false);
                          setMobileServicesOpen(false);
                        }}
                      >
                        <Button
                          variant="ghost"
                          size="sm"
                          className="w-full justify-start text-sm hover-elevate"
                          data-testid={`link-mobile-${service.label.toLowerCase().replace(/\s+/g, '-')}`}
                        >
                          {service.label}
                        </Button>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}

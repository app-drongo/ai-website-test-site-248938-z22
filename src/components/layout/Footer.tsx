'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Mail, Phone, MapPin } from 'lucide-react';
import Image from 'next/image';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  logoUrl:
    'https://pub-60de11c8c43b49ea9bd786eb6273aa91.r2.dev/65b1cc02372909b25334314b634b0b6e.svg',
  logoAlt: 'Test Site Logo',
  tagline: 'Simple, clean, and functional - your go-to testing platform for seamless experiences.',

  // Quick Links
  quickLinksTitle: 'Quick Links',
  quickLinks: [
    { label: 'Home', href: '/' },
    { label: 'Features', href: '/features' },
    { label: 'Pricing', href: '/pricing' },
  ],

  // Contact Info
  contactTitle: 'Contact',
  email: 'hello@testsite.com',
  phone: '+1 (555) 123-4567',
  address: '123 Test Street, Suite 100',

  // Legal Links
  legalTitle: 'Legal',
  legalLinks: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Cookie Policy', href: '/cookies' },
  ],

  // Copyright
  copyrightText: '© 2024 Test Site. All rights reserved.',

  // Newsletter
  newsletterTitle: 'Stay Updated',
  newsletterDescription: 'Get the latest updates and testing tips delivered to your inbox.',
  newsletterPlaceholder: 'Enter your email',
  newsletterButtonText: 'Subscribe',
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  const handleQuickLinkClick = (href: string) => {
    navigate(href);
  };

  const handleLegalLinkClick = (href: string) => {
    navigate(href);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Newsletter signup logic would go here
  };

  return (
    <footer id="footer" className="bg-muted text-muted-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12 lg:py-16">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {/* Brand Section */}
            <div className="lg:col-span-1">
              <div className="mb-4">
                <Image
                  src={config.logoUrl}
                  alt={config.logoAlt}
                  width={120}
                  height={32}
                  className="h-8 md:h-10 w-auto object-contain"
                  data-editable-src="logoUrl"
                />
              </div>
              <p className="text-sm leading-relaxed">
                <span data-editable="tagline">{config.tagline}</span>
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-semibold text-foreground mb-4">
                <span data-editable="quickLinksTitle">{config.quickLinksTitle}</span>
              </h3>
              <ul className="space-y-3">
                {config.quickLinks.map((link, idx) => (
                  <li key={idx}>
                    <Button
                      variant="ghost"
                      className="h-auto p-0 text-sm text-muted-foreground hover:text-foreground justify-start"
                      onClick={() => handleQuickLinkClick(link.href)}
                      data-editable-href={`quickLinks[${idx}].href`}
                      data-href={link.href}
                    >
                      <span data-editable={`quickLinks[${idx}].label`}>{link.label}</span>
                    </Button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="font-semibold text-foreground mb-4">
                <span data-editable="contactTitle">{config.contactTitle}</span>
              </h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <Mail className="h-4 w-4 flex-shrink-0" />
                  <span data-editable="email">{config.email}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Phone className="h-4 w-4 flex-shrink-0" />
                  <span data-editable="phone">{config.phone}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <MapPin className="h-4 w-4 flex-shrink-0" />
                  <span data-editable="address">{config.address}</span>
                </div>
              </div>
            </div>

            {/* Newsletter */}
            <div>
              <h3 className="font-semibold text-foreground mb-4">
                <span data-editable="newsletterTitle">{config.newsletterTitle}</span>
              </h3>
              <p className="text-sm mb-4">
                <span data-editable="newsletterDescription">{config.newsletterDescription}</span>
              </p>
              <form
                onSubmit={handleNewsletterSubmit}
                className="space-y-3"
                data-form-id="69581515a0b8f36dc0ecba9a"
              >
                <input
                  type="email"
                  placeholder={config.newsletterPlaceholder}
                  className="w-full px-3 py-2 text-sm bg-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                  data-editable="newsletterPlaceholder"
                />
                <Button type="submit" size="sm" className="w-full">
                  <span data-editable="newsletterButtonText">{config.newsletterButtonText}</span>
                </Button>
              </form>
            </div>
          </div>
        </div>

        <Separator />

        {/* Bottom Footer */}
        <div className="py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <p className="text-sm">
              <span data-editable="copyrightText">{config.copyrightText}</span>
            </p>

            {/* Legal Links */}
            <div className="flex items-center gap-1">
              <span className="text-sm font-medium text-foreground mr-3">
                <span data-editable="legalTitle">{config.legalTitle}</span>:
              </span>
              {config.legalLinks.map((link, idx) => (
                <div key={idx} className="flex items-center">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-auto p-1 text-xs text-muted-foreground hover:text-foreground"
                    onClick={() => handleLegalLinkClick(link.href)}
                    data-editable-href={`legalLinks[${idx}].href`}
                    data-href={link.href}
                  >
                    <span data-editable={`legalLinks[${idx}].label`}>{link.label}</span>
                  </Button>
                  {idx < config.legalLinks.length - 1 && (
                    <span className="text-muted-foreground mx-1">•</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

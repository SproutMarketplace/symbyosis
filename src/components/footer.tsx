import Link from 'next/link';
import { Logo } from '@/components/logo';

const footerLinks = {
  platform: [
    { href: '#', label: 'Collaborative Editor' },
    { href: '/search', label: 'Species Database' },
    { href: '/forums', label: 'Community Forums' },
    { href: '/review', label: 'Peer Review' },
  ],
  resources: [
    { href: '#', label: 'Documentation' },
    { href: '#', label: 'API Reference' },
    { href: '#', label: 'Tutorials' },
    { href: '#', label: 'Support' },
  ],
  community: [
    { href: '#', label: 'Discord' },
    { href: '#', label: 'GitHub' },
    { href: '#', label: 'Twitter' },
    { href: '#', label: 'Newsletter' },
  ],
};

export function Footer() {
  return (
    <footer className="w-full border-t bg-background">
      <div className="container mx-auto py-12 px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1 space-y-4">
            <Logo />
            <p className="text-muted-foreground text-sm max-w-xs">
              Connecting researchers and citizen scientists for collaborative discovery.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 col-span-1 md:col-span-3 gap-8">
            <div>
              <h4 className="font-semibold mb-3">Platform</h4>
              <ul className="space-y-2">
                {footerLinks.platform.map(link => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Resources</h4>
              <ul className="space-y-2">
                {footerLinks.resources.map(link => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Community</h4>
              <ul className="space-y-2">
                {footerLinks.community.map(link => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

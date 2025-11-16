"use client";

import Link from 'next/link';
import { Heart, ShoppingBag, User } from 'lucide-react';
import { useWishlist } from '@/context/WishlistContext';
import { Button } from './ui/button';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';
import Image from 'next/image';

const navLinks = [
  { href: '/products', label: 'Products' },
  { href: '/wishlist', label: 'Wishlist' },
  { href: '/checkout', label: 'Checkout' },
];

export default function Header() {
  const { wishlist } = useWishlist();
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHome = pathname === '/';
  const headerTextColor = isHome && !isScrolled ? 'text-white' : 'text-foreground';

  return (
    <header className={cn(
      "sticky top-0 z-50 w-full transition-all duration-300",
      isScrolled ? "bg-background/80 backdrop-blur-sm shadow-md" : "bg-transparent",
      headerTextColor
    )}>
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/logo.png" alt="Narni logo" width={100} height={40} className="h-10 w-auto" />
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-accent",
                pathname === link.href ? 'text-primary' : 'text-muted-foreground',
                 isHome && !isScrolled && pathname !== link.href && 'text-gray-200'
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <Button asChild variant="ghost" size="icon" className={cn("relative hover:bg-accent/20", isHome && !isScrolled ? 'hover:text-accent' : 'hover:text-primary')}>
            <Link href="/wishlist">
              <Heart className="h-5 w-5 fill-current text-accent" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
                  {wishlist.length}
                </span>
              )}
              <span className="sr-only">Wishlist</span>
            </Link>
          </Button>
          <Button asChild variant="ghost" size="icon" className={cn("hover:bg-accent/20", isHome && !isScrolled ? 'hover:text-accent' : 'hover:text-primary')}>
             <Link href="/checkout">
              <ShoppingBag className="h-5 w-5" />
              <span className="sr-only">Shopping Bag</span>
            </Link>
          </Button>
          <Button variant="ghost" size="icon" className={cn("hidden md:inline-flex hover:bg-accent/20", isHome && !isScrolled ? 'hover:text-accent' : 'hover:text-primary')}>
            <User className="h-5 w-5" />
            <span className="sr-only">Account</span>
          </Button>
        </div>
      </div>
    </header>
  );
}

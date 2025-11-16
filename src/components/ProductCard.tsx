"use client";

import Image from 'next/image';
import Link from 'next/link';
import { Heart } from 'lucide-react';
import type { Product } from '@/lib/types';
import { useWishlist } from '@/context/WishlistContext';
import { Button } from './ui/button';
import { cn } from '@/lib/utils';
import { Card, CardContent } from './ui/card';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { wishlist, addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const isWishlisted = isInWishlist(product.id);

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isWishlisted) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <Card className="group overflow-hidden rounded-lg border-none shadow-none bg-transparent">
      <Link href={`/products/${product.id}`} className="block">
        <CardContent className="p-0">
          <div className="relative aspect-square w-full overflow-hidden">
            <Image
              src={product.images[0].url}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              data-ai-hint={product.images[0].hint}
            />
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-3 right-3 z-10 h-9 w-9 rounded-full bg-background/70 text-accent backdrop-blur-sm transition-colors hover:bg-background"
              onClick={handleWishlistToggle}
              aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            >
              <Heart
                className={cn('h-5 w-5', isWishlisted && 'fill-current text-accent')}
              />
            </Button>
          </div>
          <div className="p-4 bg-background">
            <h3 className="font-headline text-lg font-semibold truncate">{product.name}</h3>
            <p className="text-muted-foreground mt-2 font-medium">
              ${product.price.toLocaleString()}
            </p>
          </div>
        </CardContent>
      </Link>
    </Card>
  );
}

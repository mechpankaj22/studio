'use client';

import { useWishlist } from '@/context/WishlistContext';
import ProductCard from '@/components/ProductCard';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { HeartCrack } from 'lucide-react';

export default function WishlistPage() {
  const { wishlist } = useWishlist();

  return (
    <div className="bg-background min-h-[60vh]">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="text-center mb-12">
          <h1 className="font-headline text-4xl md:text-5xl font-bold">My Wishlist</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Your curated collection of favorite pieces.
          </p>
        </div>

        {wishlist.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-10">
            {wishlist.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center flex flex-col items-center justify-center py-20 border-2 border-dashed rounded-lg">
            <HeartCrack className="w-16 h-16 text-muted-foreground/50 mb-4" />
            <h2 className="font-headline text-2xl font-semibold mb-2">Your Wishlist is Empty</h2>
            <p className="text-muted-foreground mb-6 max-w-sm">
              Looks like you haven't added any items yet. Start exploring to find something you love!
            </p>
            <Button asChild>
              <Link href="/products">Explore Collection</Link>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

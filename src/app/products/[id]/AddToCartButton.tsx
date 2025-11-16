'use client';

import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { useWishlist } from '@/context/WishlistContext';
import { Heart, ShoppingBag } from 'lucide-react';
import type { Product } from '@/lib/types';
import { cn } from '@/lib/utils';

export default function AddToCartButton({ product }: { product: Product }) {
  const { toast } = useToast();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const isWishlisted = isInWishlist(product.id);

  const handleAddToCart = () => {
    toast({
      title: "Added to Bag",
      description: `${product.name} has been added to your shopping bag.`,
    });
  };

  const handleWishlistToggle = () => {
    if (isWishlisted) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <div className="flex items-center gap-4">
      <Button size="lg" className="flex-1" onClick={handleAddToCart}>
        <ShoppingBag className="mr-2 h-5 w-5" /> Add to Bag
      </Button>
      <Button
        variant="outline"
        size="lg"
        className="px-4"
        onClick={handleWishlistToggle}
        aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
      >
        <Heart className={cn('h-5 w-5', isWishlisted && 'fill-current text-primary')} />
      </Button>
    </div>
  );
}

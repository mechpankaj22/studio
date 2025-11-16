"use client";

import type { Product } from '@/lib/types';
import { createContext, useContext, useState, ReactNode, useEffect, useCallback } from 'react';
import { useToast } from "@/hooks/use-toast"

interface WishlistContextType {
  wishlist: Product[];
  addToWishlist: (product: Product) => void;
  removeFromWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    try {
      const savedWishlist = localStorage.getItem('narni-wishlist');
      if (savedWishlist) {
        setWishlist(JSON.parse(savedWishlist));
      }
    } catch (error) {
      console.error("Failed to load wishlist from localStorage", error);
    }
  }, []);

  const updateLocalStorage = (updatedWishlist: Product[]) => {
    try {
      localStorage.setItem('narni-wishlist', JSON.stringify(updatedWishlist));
    } catch (error) {
      console.error("Failed to save wishlist to localStorage", error);
    }
  };

  const addToWishlist = useCallback((product: Product) => {
    setWishlist((prev) => {
      if (prev.some(p => p.id === product.id)) {
        return prev;
      }
      const newWishlist = [...prev, product];
      updateLocalStorage(newWishlist);
      toast({
        title: "Added to Wishlist",
        description: `${product.name} has been added to your wishlist.`,
      });
      return newWishlist;
    });
  }, [toast]);

  const removeFromWishlist = useCallback((productId: string) => {
    setWishlist((prev) => {
      const productToRemove = prev.find(p => p.id === productId);
      const newWishlist = prev.filter((p) => p.id !== productId);
      updateLocalStorage(newWishlist);
      if (productToRemove) {
        toast({
          title: "Removed from Wishlist",
          description: `${productToRemove.name} has been removed from your wishlist.`,
        });
      }
      return newWishlist;
    });
  }, [toast]);

  const isInWishlist = useCallback((productId: string) => {
    return wishlist.some((p) => p.id === productId);
  }, [wishlist]);

  return (
    <WishlistContext.Provider value={{ wishlist, addToWishlist, removeFromWishlist, isInWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (context === undefined) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
}

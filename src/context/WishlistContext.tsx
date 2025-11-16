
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

type ToastInfo = {
  type: 'added' | 'removed';
  productName: string;
} | null;

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const { toast } = useToast();
  const [toastInfo, setToastInfo] = useState<ToastInfo>(null);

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

  useEffect(() => {
    if (toastInfo) {
      if (toastInfo.type === 'added') {
        toast({
          title: "Added to Wishlist",
          description: `${toastInfo.productName} has been added to your wishlist.`,
        });
      } else if (toastInfo.type === 'removed') {
         toast({
          title: "Removed from Wishlist",
          description: `${toastInfo.productName} has been removed from your wishlist.`,
        });
      }
      setToastInfo(null);
    }
  }, [toastInfo, toast]);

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
      setToastInfo({type: 'added', productName: product.name});
      return newWishlist;
    });
  }, []);

  const removeFromWishlist = useCallback((productId: string) => {
    setWishlist((prev) => {
      const productToRemove = prev.find(p => p.id === productId);
      const newWishlist = prev.filter((p) => p.id !== productId);
      updateLocalStorage(newWishlist);
      if (productToRemove) {
        setToastInfo({type: 'removed', productName: productToRemove.name});
      }
      return newWishlist;
    });
  }, []);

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

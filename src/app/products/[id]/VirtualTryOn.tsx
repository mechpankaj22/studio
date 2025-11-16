'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { handleVirtualTryOn } from './actions';
import { Upload, Sparkles, Loader2, X } from 'lucide-react';
import type { Product } from '@/lib/types';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function VirtualTryOn({ product }: { product: Product }) {
  const [userImage, setUserImage] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const placeholderUserImage = PlaceHolderImages.find(img => img.id === 'user-placeholder');

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setUserImage(e.target?.result as string);
        setGeneratedImage(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const onTryOn = async () => {
    if (!userImage) {
      setError("Please upload an image of yourself first.");
      return;
    }
    setLoading(true);
    setError(null);
    setGeneratedImage(null);
    const result = await handleVirtualTryOn(userImage, product.images[0].url);
    if (result.success) {
      setGeneratedImage(result.image);
    } else {
      setError(result.error || "An unknown error occurred.");
    }
    setLoading(false);
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" className="w-full mt-4">
          <Sparkles className="mr-2 h-5 w-5 text-accent" />
          Virtual Try-On
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl">Virtual Try-On: {product.name}</DialogTitle>
        </DialogHeader>
        <div className="grid md:grid-cols-2 gap-6 mt-4 items-center">
            {/* Left side: Upload & Product */}
            <div className="space-y-4">
                <div className="relative aspect-[4/5] w-full bg-muted rounded-lg flex items-center justify-center overflow-hidden border-2 border-dashed">
                    {userImage ? (
                        <>
                            <Image src={userImage} alt="User" fill className="object-cover" />
                             <Button
                                variant="destructive"
                                size="icon"
                                className="absolute top-2 right-2 z-10 h-8 w-8 rounded-full"
                                onClick={() => {
                                    setUserImage(null);
                                    if(fileInputRef.current) fileInputRef.current.value = "";
                                }}
                            >
                                <X className="h-4 w-4" />
                            </Button>
                        </>
                    ) : (
                       <div className="text-center text-muted-foreground p-4">
                            {placeholderUserImage && <Image src={placeholderUserImage.imageUrl} alt="Upload placeholder" width={100} height={125} className="mx-auto mb-4 rounded opacity-50" data-ai-hint={placeholderUserImage.imageHint} />}
                            <p className="font-semibold">Upload a photo of yourself</p>
                            <p className="text-xs">For best results, use a full-body photo.</p>
                       </div>
                    )}
                </div>
                 <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept="image/*"
                    className="hidden"
                    id="user-photo-upload"
                />
                 <Button variant="outline" className="w-full" onClick={() => fileInputRef.current?.click()}>
                    <Upload className="mr-2 h-4 w-4" />
                    {userImage ? "Change Photo" : "Upload Photo"}
                </Button>
            </div>

            {/* Right side: Generated Image */}
             <div className="flex flex-col items-center justify-center gap-4">
                <div className="relative aspect-[4/5] w-full bg-muted rounded-lg flex items-center justify-center overflow-hidden border-2 border-dashed">
                    {loading ? (
                        <div className="flex flex-col items-center gap-2 text-muted-foreground">
                            <Loader2 className="h-8 w-8 animate-spin" />
                            <p>Generating your try-on...</p>
                        </div>
                    ) : generatedImage ? (
                        <Image src={generatedImage} alt="Virtual try-on result" fill className="object-cover" />
                    ) : (
                         <div className="text-center text-muted-foreground p-4">
                            <Image src={product.images[0].url} alt={product.name} width={100} height={100} className="mx-auto mb-4 rounded opacity-50" />
                            <p className="font-semibold">Your try-on will appear here</p>
                        </div>
                    )}
                </div>
                 <Button onClick={onTryOn} disabled={!userImage || loading} className="w-full">
                    <Sparkles className="mr-2 h-4 w-4" />
                    {loading ? 'Generating...' : 'Try It On'}
                </Button>
            </div>
        </div>
        {error && (
            <Alert variant="destructive" className="mt-4">
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}
      </DialogContent>
    </Dialog>
  );
}

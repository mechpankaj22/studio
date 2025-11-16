import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {

  const galleryImages = [
    PlaceHolderImages.find(img => img.id === 'product-1b'),
    PlaceHolderImages.find(img => img.id === 'product-2c'),
    PlaceHolderImages.find(img => img.id === 'product-3b'),
  ].filter(Boolean);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[80vh] w-full text-white overflow-hidden">
        <video
          src="/one.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-1/2 left-1/2 w-full h-full min-w-full min-h-full object-cover transform -translate-x-1/2 -translate-y-1/2"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center p-4">
          <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight">
            The Art of Creation
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl text-gray-200">
            Discover a world where timeless elegance meets contemporary design. Each piece is a masterpiece of craftsmanship.
          </p>
          <Button asChild size="lg" className="mt-8 bg-primary text-primary-foreground hover:bg-primary/90">
            <Link href="/products">
              Explore Collection <ArrowRight className="ml-2" />
            </Link>
          </Button>
        </div>
      </section>
      
      {/* Brand Showcase Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Our Philosophy</h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
              We believe in the power of detail and the pursuit of perfection. Our creations are more than accessories; they are an extension of your unique story, crafted to last a lifetime.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 items-center text-center">
            <div className="flex flex-col items-center">
              <div className="relative w-full aspect-square overflow-hidden rounded-lg mb-4">
                {galleryImages[0] && (
                  <Image src={galleryImages[0].imageUrl} alt="Craftsmanship detail" fill className="object-cover" data-ai-hint={galleryImages[0].imageHint}/>
                )}
              </div>
              <h3 className="font-headline text-xl font-semibold">Exquisite Craftsmanship</h3>
              <p className="text-muted-foreground mt-2">Every stitch and seam is meticulously executed by our master artisans.</p>
            </div>
             <div className="flex flex-col items-center">
              <div className="relative w-full aspect-square overflow-hidden rounded-lg mb-4">
                 {galleryImages[1] && (
                  <Image src={galleryImages[1].imageUrl} alt="Timeless design" fill className="object-cover" data-ai-hint={galleryImages[1].imageHint}/>
                )}
              </div>
              <h3 className="font-headline text-xl font-semibold">Timeless Design</h3>
              <p className="text-muted-foreground mt-2">Styles that transcend seasons, blending classic forms with modern sensibility.</p>
            </div>
             <div className="flex flex-col items-center">
              <div className="relative w-full aspect-square overflow-hidden rounded-lg mb-4">
                 {galleryImages[2] && (
                  <Image src={galleryImages[2].imageUrl} alt="Lasting materials" fill className="object-cover" data-ai-hint={galleryImages[2].imageHint}/>
                )}
              </div>
              <h3 className="font-headline text-xl font-semibold">Finest Materials</h3>
              <p className="text-muted-foreground mt-2">Sourcing only the most supple leathers and premium hardware.</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

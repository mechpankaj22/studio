import Link from 'next/link';
import { Button } from '@/components/ui/button';
import ProductCard from '@/components/ProductCard';
import { products } from '@/lib/products';
import PersonalizedRecommendations from '@/components/PersonalizedRecommendations';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  const featuredProducts = products.slice(0, 3);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[80vh] w-full text-white overflow-hidden">
        {/* 
          Replace 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4' 
          with the path to your custom video file. 
          For example, if you add a video to your `public` folder, the path would be '/your-video-name.mp4'
        */}
        <video
          src="https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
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
          <Button asChild size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/products">
              Explore Collection <ArrowRight className="ml-2" />
            </Link>
          </Button>
        </div>
      </section>
      
      {/* Featured Products */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="font-headline text-3xl md:text-4xl text-center font-bold mb-12">
            Featured Collection
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild variant="outline">
              <Link href="/products">View All Products</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Personalized Recommendations */}
      <section className="py-16 md:py-24 bg-secondary/50">
        <div className="container mx-auto px-4">
           <h2 className="font-headline text-3xl md:text-4xl text-center font-bold mb-4">
            Your Personal Stylist
          </h2>
          <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-12">
            Let our AI-powered stylist find the perfect handbag to complement your unique style. Describe your preferences below to get started.
          </p>
          <PersonalizedRecommendations />
        </div>
      </section>
    </div>
  );
}

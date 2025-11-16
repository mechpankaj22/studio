import { products } from '@/lib/products';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import AddToCartButton from './AddToCartButton';
import VirtualTryOn from './VirtualTryOn';

export async function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = products.find((p) => p.id === params.id);

  if (!product) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-start">
        <div className="w-full">
           <Carousel className="w-full">
            <CarouselContent>
              {product.images.map((image, index) => (
                <CarouselItem key={index}>
                  <div className="aspect-square relative w-full overflow-hidden rounded-lg">
                    <Image
                      src={image.url}
                      alt={`${product.name} - view ${index + 1}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                      data-ai-hint={image.hint}
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="ml-16" />
            <CarouselNext className="mr-16" />
          </Carousel>
        </div>

        <div className="flex flex-col gap-6">
          <div className="space-y-2">
            <h1 className="font-headline text-3xl md:text-4xl font-bold">{product.name}</h1>
            <p className="text-2xl text-primary font-medium">${product.price.toLocaleString()}</p>
          </div>
          <p className="text-muted-foreground leading-relaxed">{product.description}</p>
          
          <AddToCartButton product={product} />

          <Accordion type="single" collapsible className="w-full" defaultValue="description">
            <AccordionItem value="description">
              <AccordionTrigger className="font-headline text-lg">Description & Details</AccordionTrigger>
              <AccordionContent className="text-muted-foreground space-y-2">
                <p>{product.details}</p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="material">
              <AccordionTrigger className="font-headline text-lg">Material</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                <p>{product.material}</p>
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          <VirtualTryOn product={product} />
        </div>
      </div>
    </div>
  );
}

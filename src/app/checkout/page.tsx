'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

export default function CheckoutPage() {
  const { toast } = useToast();
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: 'Order Placed!',
      description: 'Thank you for your purchase. A confirmation has been sent to your email.',
    });
    // In a real app, you would clear the cart here.
    setTimeout(() => {
      router.push('/');
    }, 2000);
  };

  return (
    <div className="container mx-auto px-4 py-12 md:py-16">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">Checkout</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Complete your purchase securely.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-12 lg:gap-20">
        {/* Shipping and Payment Details */}
        <div className="space-y-8">
          <div>
            <h2 className="font-headline text-2xl font-semibold mb-4">Shipping Information</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="first-name">First Name</Label>
                <Input id="first-name" placeholder="John" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="last-name">Last Name</Label>
                <Input id="last-name" placeholder="Doe" required />
              </div>
              <div className="sm:col-span-2 space-y-2">
                <Label htmlFor="address">Address</Label>
                <Input id="address" placeholder="123 Luxury Lane" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="city">City</Label>
                <Input id="city" placeholder="New York" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="zip-code">ZIP Code</Label>
                <Input id="zip-code" placeholder="10001" required />
              </div>
            </div>
          </div>

          <div>
            <h2 className="font-headline text-2xl font-semibold mb-4">Payment Details</h2>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="card-number">Card Number</Label>
                <Input id="card-number" placeholder="**** **** **** 1234" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="expiry-date">Expiry Date</Label>
                  <Input id="expiry-date" placeholder="MM / YY" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cvc">CVC</Label>
                  <Input id="cvc" placeholder="123" required />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="bg-secondary/50 p-8 rounded-lg h-fit">
          <h2 className="font-headline text-2xl font-semibold mb-6">Order Summary</h2>
          <div className="space-y-4 text-muted-foreground">
            <div className="flex justify-between">
              <span>La Luna Handbag (x1)</span>
              <span className="font-medium text-foreground">$2,400.00</span>
            </div>
            <div className="flex justify-between">
              <span>Seraphina Clutch (x1)</span>
              <span className="font-medium text-foreground">$1,850.00</span>
            </div>
            <Separator className="my-4" />
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-medium text-foreground">$4,250.00</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span className="font-medium text-foreground">Free</span>
            </div>
            <div className="flex justify-between">
              <span>Taxes</span>
              <span className="font-medium text-foreground">$340.00</span>
            </div>
            <Separator className="my-4 bg-border/50" />
            <div className="flex justify-between font-bold text-lg text-foreground">
              <span>Total</span>
              <span>$4,590.00</span>
            </div>
          </div>
          <Button type="submit" size="lg" className="w-full mt-8">
            Place Order
          </Button>
        </div>
      </form>
    </div>
  );
}

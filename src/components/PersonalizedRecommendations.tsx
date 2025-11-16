'use client';

import { useState } from 'react';
import { getPersonalizedRecommendations } from '@/ai/flows/personalized-style-recommendations';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Loader2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import ProductCard from './ProductCard';
import type { Product } from '@/lib/types';

interface Recommendation extends Omit<Product, 'price' | 'details' | 'material' | 'category' > {
  styleTags: string[];
}

export default function PersonalizedRecommendations() {
  const [preferences, setPreferences] = useState('');
  const [recommendations, setRecommendations] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setRecommendations([]);

    try {
      const result = await getPersonalizedRecommendations({
        userPreferences: preferences,
        browsingHistory: 'User has shown interest in elegant, classic, and minimalist designs.',
      });

      // This is a simple mapping. A real app might need to fetch full product details.
      const mappedRecommendations: Product[] = result.recommendations.map((rec, index) => ({
        id: (100 + index).toString(), // dummy ID
        name: rec.name,
        price: 2000, // dummy price
        description: rec.description,
        details: '',
        material: '',
        category: 'Handbags',
        images: [{ id: `rec-${index}`, url: rec.imageUrl, hint: 'handbag' }],
      }));
      setRecommendations(mappedRecommendations);
      
    } catch (err) {
      setError('Sorry, we couldn\'t generate recommendations at this time. Please try again later.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Textarea
          value={preferences}
          onChange={(e) => setPreferences(e.target.value)}
          placeholder="e.g., I love classic tote bags in neutral colors. I need something for everyday work use."
          className="min-h-[100px] bg-background"
          rows={4}
        />
        <Button type="submit" disabled={loading || !preferences.trim()} className="w-full md:w-auto">
          {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {loading ? 'Finding Your Style...' : 'Get Recommendations'}
        </Button>
      </form>

      {error && (
        <Alert variant="destructive" className="mt-8">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {recommendations.length > 0 && (
         <div className="mt-12">
            <h3 className="font-headline text-2xl text-center font-bold mb-8">
                Specially For You
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {recommendations.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
      )}
    </div>
  );
}

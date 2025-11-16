'use server';

import { virtualTryOn } from '@/ai/flows/virtual-try-on';

async function urlToDataUri(url: string): Promise<string> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch image: ${response.statusText}`);
  }
  const blob = await response.blob();
  const buffer = Buffer.from(await blob.arrayBuffer());
  return `data:${blob.type};base64,${buffer.toString('base64')}`;
}

export async function handleVirtualTryOn(
  personDataUri: string,
  handbagImageUrl: string
) {
  try {
    const handbagDataUri = await urlToDataUri(handbagImageUrl);
    const result = await virtualTryOn({
      personDataUri,
      handbagDataUri,
    });
    return { success: true, image: result.editedImage };
  } catch (error) {
    console.error('Virtual try-on failed:', error);
    return { success: false, error: 'Failed to generate try-on image. Please try again.' };
  }
}

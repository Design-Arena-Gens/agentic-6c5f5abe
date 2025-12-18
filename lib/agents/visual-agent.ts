import openai from '../openai';
import { ArchitectOutput } from './architect-agent';

export interface VisualOutput {
  heroImageUrl: string;
  colorPalette: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    text: string;
  };
  designEffects: {
    glassmorphism: boolean;
    neumorphism: boolean;
    gradients: boolean;
  };
  typography: {
    headingFont: string;
    bodyFont: string;
  };
}

export async function visualAgent(architecture: ArchitectOutput): Promise<VisualOutput> {
  // Generate hero image with DALL-E
  let heroImageUrl = '';

  try {
    const imagePrompt = `Professional hero image for a ${architecture.industry} website, ${architecture.theme} style, modern, high quality, no text, business focused, clean composition`;

    const imageResponse = await openai.images.generate({
      model: 'dall-e-3',
      prompt: imagePrompt,
      size: '1792x1024',
      quality: 'standard',
      n: 1,
    });

    heroImageUrl = imageResponse.data?.[0]?.url || '';
  } catch (error) {
    // Fallback to placeholder
    heroImageUrl = 'https://images.unsplash.com/photo-1557821552-17105176677c?w=1792&h=1024&fit=crop';
  }

  // Generate color palette based on theme
  const colorPalettes: Record<string, any> = {
    'Modern Minimal': {
      primary: '#000000',
      secondary: '#ffffff',
      accent: '#3b82f6',
      background: '#ffffff',
      text: '#1f2937'
    },
    'Bold & Vibrant': {
      primary: '#ef4444',
      secondary: '#f59e0b',
      accent: '#8b5cf6',
      background: '#ffffff',
      text: '#1f2937'
    },
    'Dark Mode': {
      primary: '#3b82f6',
      secondary: '#8b5cf6',
      accent: '#06b6d4',
      background: '#0f172a',
      text: '#f1f5f9'
    },
    'Glassmorphism': {
      primary: '#6366f1',
      secondary: '#8b5cf6',
      accent: '#06b6d4',
      background: '#f8fafc',
      text: '#1e293b'
    },
    'Neumorphism': {
      primary: '#6366f1',
      secondary: '#8b5cf6',
      accent: '#ec4899',
      background: '#e2e8f0',
      text: '#1e293b'
    }
  };

  const palette = colorPalettes[architecture.theme] || colorPalettes['Modern Minimal'];

  const designEffects = {
    glassmorphism: architecture.theme === 'Glassmorphism',
    neumorphism: architecture.theme === 'Neumorphism',
    gradients: ['Gradient Flow', 'Bold & Vibrant', 'Dark Mode'].includes(architecture.theme)
  };

  return {
    heroImageUrl,
    colorPalette: palette,
    designEffects,
    typography: {
      headingFont: 'Inter',
      bodyFont: 'Inter'
    }
  };
}

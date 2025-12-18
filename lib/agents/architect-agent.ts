import openai from '../openai';
import { Industry, Theme } from '../utils';

export interface ArchitectInput {
  userInput: string;
}

export interface ArchitectOutput {
  industry: Industry;
  theme: Theme;
  businessName: string;
  description: string;
  structure: {
    sections: string[];
    features: string[];
  };
}

export async function architectAgent(input: ArchitectInput): Promise<ArchitectOutput> {
  const prompt = `You are an expert web architect. Analyze this user input and determine:
1. The most appropriate industry from these 24 options: E-commerce, Real Estate, Restaurant, Healthcare, Education, Legal, Fitness, Photography, Consulting, SaaS, Agency, Portfolio, Blog, Travel, Automotive, Fashion, Non-Profit, Entertainment, Finance, Technology, Beauty, Construction, Events, Interior Design
2. The best theme from these 20 styles: Modern Minimal, Bold & Vibrant, Dark Mode, Glassmorphism, Neumorphism, Gradient Flow, Corporate Professional, Creative Agency, Luxury Premium, Tech Startup, Eco Green, Retro Vintage, Brutalist, Elegant Classic, Playful Fun, Industrial, Scandinavian, Cyberpunk, Art Deco, Bauhaus
3. A business name (if not provided)
4. A brief description
5. Recommended website sections
6. Key features to include

User input: "${input.userInput}"

Respond ONLY with valid JSON in this exact format:
{
  "industry": "selected industry",
  "theme": "selected theme",
  "businessName": "business name",
  "description": "brief description",
  "structure": {
    "sections": ["Hero", "About", "Services", "Contact"],
    "features": ["Contact Form", "Social Media Links"]
  }
}`;

  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7,
    });

    const content = response.choices[0].message.content || '{}';
    return JSON.parse(content);
  } catch (error) {
    // Fallback for demo mode
    return {
      industry: 'Technology' as Industry,
      theme: 'Modern Minimal' as Theme,
      businessName: input.userInput.split(' ').slice(0, 3).join(' ') || 'My Business',
      description: 'A modern business website',
      structure: {
        sections: ['Hero', 'About', 'Services', 'Testimonials', 'Contact'],
        features: ['Contact Form', 'Social Media Links', 'Newsletter Signup']
      }
    };
  }
}

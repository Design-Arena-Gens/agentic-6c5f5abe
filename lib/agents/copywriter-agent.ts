import openai from '../openai';
import { ArchitectOutput } from './architect-agent';

export interface CopywriterOutput {
  hero: {
    headline: string;
    subheadline: string;
    cta: string;
  };
  about: {
    title: string;
    content: string;
  };
  services: Array<{
    title: string;
    description: string;
    icon: string;
  }>;
  testimonials: Array<{
    name: string;
    role: string;
    content: string;
    rating: number;
  }>;
  contact: {
    title: string;
    description: string;
  };
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
  jsonLd: any;
}

export async function copywriterAgent(architecture: ArchitectOutput): Promise<CopywriterOutput> {
  const prompt = `You are an expert copywriter and SEO specialist. Create compelling, SEO-optimized content for a ${architecture.industry} website with ${architecture.theme} theme.

Business: ${architecture.businessName}
Description: ${architecture.description}
Sections: ${architecture.structure.sections.join(', ')}

Generate:
1. Hero section with headline, subheadline, and CTA
2. About section
3. 3-6 services/offerings with icons (use lucide-react icon names like "Zap", "Shield", "Rocket")
4. 3 testimonials
5. Contact section
6. SEO meta tags and keywords
7. JSON-LD structured data

Respond ONLY with valid JSON in this exact format:
{
  "hero": {
    "headline": "string",
    "subheadline": "string",
    "cta": "string"
  },
  "about": {
    "title": "string",
    "content": "string"
  },
  "services": [
    {"title": "string", "description": "string", "icon": "Zap"}
  ],
  "testimonials": [
    {"name": "string", "role": "string", "content": "string", "rating": 5}
  ],
  "contact": {
    "title": "string",
    "description": "string"
  },
  "seo": {
    "title": "string",
    "description": "string",
    "keywords": ["keyword1", "keyword2"]
  },
  "jsonLd": {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "${architecture.businessName}"
  }
}`;

  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.8,
    });

    const content = response.choices[0].message.content || '{}';
    return JSON.parse(content);
  } catch (error) {
    // Fallback for demo mode
    return {
      hero: {
        headline: `Welcome to ${architecture.businessName}`,
        subheadline: 'Transforming ideas into exceptional digital experiences',
        cta: 'Get Started'
      },
      about: {
        title: 'About Us',
        content: `${architecture.businessName} is dedicated to delivering excellence in ${architecture.industry.toLowerCase()}. We combine innovation with expertise to help you achieve your goals.`
      },
      services: [
        { title: 'Strategy', description: 'Data-driven solutions tailored to your needs', icon: 'Target' },
        { title: 'Design', description: 'Beautiful, user-centered experiences', icon: 'Palette' },
        { title: 'Development', description: 'Cutting-edge technology implementation', icon: 'Code' },
        { title: 'Support', description: '24/7 dedicated customer service', icon: 'HeadphonesIcon' }
      ],
      testimonials: [
        { name: 'Sarah Johnson', role: 'CEO at TechCorp', content: 'Outstanding service and results beyond expectations!', rating: 5 },
        { name: 'Mike Chen', role: 'Founder', content: 'Professional, reliable, and innovative team.', rating: 5 },
        { name: 'Emily Rodriguez', role: 'Marketing Director', content: 'Best decision we made for our business!', rating: 5 }
      ],
      contact: {
        title: 'Get In Touch',
        description: 'Ready to start your project? Contact us today and let\'s build something amazing together.'
      },
      seo: {
        title: `${architecture.businessName} | ${architecture.industry}`,
        description: architecture.description,
        keywords: [architecture.industry.toLowerCase(), architecture.theme.toLowerCase(), 'professional', 'services']
      },
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        'name': architecture.businessName,
        'description': architecture.description
      }
    };
  }
}

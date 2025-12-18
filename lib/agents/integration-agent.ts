import { ArchitectOutput } from './architect-agent';

export interface IntegrationOutput {
  stripe: {
    enabled: boolean;
    productTypes: string[];
  };
  booking: {
    enabled: boolean;
    type: 'calendar' | 'appointment' | 'none';
  };
  contactForm: {
    enabled: boolean;
    fields: Array<{
      name: string;
      type: string;
      required: boolean;
      placeholder: string;
    }>;
  };
  analytics: {
    enabled: boolean;
  };
  newsletter: {
    enabled: boolean;
  };
}

export async function integrationAgent(architecture: ArchitectOutput): Promise<IntegrationOutput> {
  // Determine integrations based on industry and features
  const needsPayments = ['E-commerce', 'SaaS', 'Consulting', 'Fitness', 'Events'].includes(architecture.industry);
  const needsBooking = ['Restaurant', 'Healthcare', 'Legal', 'Fitness', 'Photography', 'Consulting', 'Beauty', 'Events'].includes(architecture.industry);

  const contactFields = [
    { name: 'name', type: 'text', required: true, placeholder: 'Your Name' },
    { name: 'email', type: 'email', required: true, placeholder: 'your@email.com' },
    { name: 'phone', type: 'tel', required: false, placeholder: 'Phone Number' },
    { name: 'message', type: 'textarea', required: true, placeholder: 'Your Message' }
  ];

  return {
    stripe: {
      enabled: needsPayments,
      productTypes: needsPayments ? ['subscription', 'one-time'] : []
    },
    booking: {
      enabled: needsBooking,
      type: needsBooking ? 'appointment' : 'none'
    },
    contactForm: {
      enabled: true,
      fields: contactFields
    },
    analytics: {
      enabled: true
    },
    newsletter: {
      enabled: true
    }
  };
}

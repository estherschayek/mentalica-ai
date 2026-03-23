import type { SiteContent, Language } from './types';

const createTranslatedString = (en: string): Record<Language, string> => ({
  en,
  he: en,
  de: en,
  es: en,
  it: en,
  fr: en,
  ar: en,
  ru: en,
  pt: en,
  zh: en,
  ja: en,
  ko: en,
  nl: en,
  pl: en,
  tr: en,
  el: en,
  ro: en,
  hu: en,
  sv: en,
});

export const defaultContent: SiteContent = {
  headline: createTranslatedString('Welcome to Mentalica'),
  subheadline: createTranslatedString('Your mental wellness companion'),
  menuItems: {
    home: createTranslatedString('Home'),
    about: createTranslatedString('About'),
    services: createTranslatedString('Services'),
    faq: createTranslatedString('FAQ'),
    contact: createTranslatedString('Contact'),
  },
  contentRows: [
    {
      id: 'row-1',
      leftSquare: {
        type: 'text',
        content: createTranslatedString('Discover peace of mind with our comprehensive mental health resources.'),
      },
      rightSquare: {
        type: 'image',
        content: createTranslatedString(''),
        imageUrl: '/images/wellness-1.jpg',
      },
    },
    {
      id: 'row-2',
      leftSquare: {
        type: 'image',
        content: createTranslatedString(''),
        imageUrl: '/images/wellness-2.jpg',
      },
      rightSquare: {
        type: 'text',
        content: createTranslatedString('Professional guidance tailored to your unique journey.'),
      },
    },
    {
      id: 'row-3',
      leftSquare: {
        type: 'text',
        content: createTranslatedString('Connect with certified therapists and counselors.'),
      },
      rightSquare: {
        type: 'image',
        content: createTranslatedString(''),
        imageUrl: '/images/wellness-3.jpg',
      },
    },
    {
      id: 'row-4',
      leftSquare: {
        type: 'image',
        content: createTranslatedString(''),
        imageUrl: '/images/wellness-4.jpg',
      },
      rightSquare: {
        type: 'text',
        content: createTranslatedString('Evidence-based approaches for lasting change.'),
      },
    },
    {
      id: 'row-5',
      leftSquare: {
        type: 'text',
        content: createTranslatedString('Begin your transformation today.'),
      },
      rightSquare: {
        type: 'image',
        content: createTranslatedString(''),
        imageUrl: '/images/wellness-5.jpg',
      },
    },
  ],
  faqItems: Array.from({ length: 15 }, (_, i) => ({
    id: `faq-${i + 1}`,
    question: createTranslatedString(`Frequently asked question ${i + 1}?`),
    answer: createTranslatedString(`This is the answer to frequently asked question ${i + 1}. We provide comprehensive information to help you understand our services better.`),
  })),
  footer: {
    rules: createTranslatedString('Terms & Conditions'),
    rulesContent: createTranslatedString('Please read our terms and conditions carefully before using our services.'),
    disclaimer: createTranslatedString('Disclaimer: The information provided on this website is for general informational purposes only and should not be considered as professional medical advice. Always consult with a qualified healthcare provider for diagnosis and treatment.'),
  },
};

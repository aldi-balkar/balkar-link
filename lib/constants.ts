export const APP_NAME = 'Balkar Link';
export const APP_DOMAIN = 'balkar.link';
export const APP_DESCRIPTION = 'Your inclusive link-in-bio platform';

export const PRICING_PLANS = [
  {
    name: 'Free',
    price: 0,
    features: [
      'Unlimited links',
      'Basic customization',
      'Standard accessibility features',
    ],
  },
  {
    name: 'Disability',
    price: 0,
    features: [
      'All Free features',
      'Enhanced accessibility',
      'Priority support',
      'Custom domain',
    ],
    badge: 'For users with disabilities',
  },
  {
    name: 'Premium',
    price: 9.99,
    features: [
      'All Disability features',
      'Advanced analytics',
      'Custom themes',
      'Remove branding',
    ],
  },
];

export const DISABILITY_TYPES = [
  { value: 'visual', label: 'Visual Impairment', description: 'Blindness, low vision, color blindness' },
  { value: 'hearing', label: 'Hearing Impairment', description: 'Deafness, hard of hearing' },
  { value: 'mobility', label: 'Mobility Impairment', description: 'Wheelchair users, limited dexterity' },
  { value: 'cognitive', label: 'Cognitive Disability', description: 'Learning disabilities, memory issues' },
  { value: 'speech', label: 'Speech Disability', description: 'Difficulty speaking or communicating' },
  { value: 'neurological', label: 'Neurological Disability', description: 'Autism, ADHD, dyslexia' },
  { value: 'chronic', label: 'Chronic Illness', description: 'Long-term health conditions' },
  { value: 'other', label: 'Other', description: 'Other types of disability' },
];

export const FEATURES = [
  {
    icon: '♿',
    title: 'Accessibility First',
    description: 'Built with screen readers, keyboard navigation, and high contrast in mind.',
  },
  {
    icon: '🎨',
    title: 'Beautiful Design',
    description: 'Clean, modern interface that looks great on all devices.',
  },
  {
    icon: '⚡',
    title: 'Lightning Fast',
    description: 'Optimized performance for instant page loads.',
  },
  {
    icon: '🔒',
    title: 'Secure & Private',
    description: 'Your data is protected with industry-standard security.',
  },
];

export const SITE_CONFIG = {
  brandName: 'Northlane Realty',
  tagline: 'Clear guidance for buying, renting, and selling homes and commercial spaces.',
  // Replace with your live Web3Forms access key from https://web3forms.com/
  web3formsAccessKey: 'YOUR_WEB3FORMS_ACCESS_KEY',
  web3formsEndpoint: 'https://api.web3forms.com/submit',
  contact: {
    phoneDisplay: '+91 80 4120 7400',
    phoneHref: 'tel:+918041207400',
    whatsappNumber: '918041207400',
    whatsappHref: 'https://wa.me/918041207400?text=Hello%20Northlane%20Realty%2C%20I%20would%20like%20to%20discuss%20a%20property.',
    email: 'hello@northlanerealty.example',
    officeAddress: 'Level 4, 18 Lavelle Road, Bengaluru 560001',
    hours: 'Mon – Sat, 9:30 AM – 6:30 PM',
  },
  // Replace with your registered RERA number before launch
  reraNumber: 'RERA-DEMO-KA-2026-000000 (Sample placeholder)',
  disclaimer:
    'Demo website showing sample listings, sample figures, and sample reviews for presentation purposes.',
} as const;

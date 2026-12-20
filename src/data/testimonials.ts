export interface Testimonial {
  id: string;
  name: string;
  location: string;
  role?: string;
  sourceProgram: string;
  quote: string;
  rating: number;
  featured: boolean;
}

/**
 * Verified verbatim student testimonials sourced directly from:
 * https://svarakshiya.com/3hours-kurtipatternmakingmastery
 *
 * Every quote below is from the 3-Hour Kurti Pattern Making Masterclass.
 * Do NOT attribute these reviews as completions of the 21-Day Challenge.
 * Never alter verbatim quotes.
 */
export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'mohana-devi',
    name: 'Mohana Devi',
    location: 'Pollachi, Tamil Nadu',
    sourceProgram: '3-Hour Kurti Pattern Making Masterclass',
    quote:
      'This is my First Online class. The explanations are very clear. I had a doubt in Armhole, but this Masterclass cleared all my doubts.',
    rating: 5,
    featured: true,
  },
  {
    id: 'tamilselvi',
    name: 'Tamilselvi',
    location: 'Tanjore, Tamil Nadu',
    sourceProgram: '3-Hour Kurti Pattern Making Masterclass',
    quote:
      'The class was very easy to follow and the explanations were easy to understand. The overall class was very helpful for me.',
    rating: 5,
    featured: true,
  },
  {
    id: 'monali-mistry',
    name: 'Monali Mistry',
    location: 'Bardoli, Gujarat',
    sourceProgram: '3-Hour Kurti Pattern Making Masterclass',
    quote:
      'Thankyou so much for this Masterclass. All your informations are very well structured and it helped me clear all my doubts with the concepts. The steps were very easy to follow.',
    rating: 5,
    featured: true,
  },
  {
    id: 'pratiba',
    name: 'Pratiba',
    location: 'Tirupur, Tamil Nadu',
    sourceProgram: '3-Hour Kurti Pattern Making Masterclass',
    quote:
      'This is my first Online class. All my doubts were cleared. Thank you much for this Masterclass.',
    rating: 5,
    featured: true,
  },
];

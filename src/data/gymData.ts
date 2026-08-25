import { ProgramItem, MembershipPlan, ReviewItem, HighlightItem } from '../types';

export const GYM_INFO = {
  name: 'ARG FITNESS',
  tagline: 'Transform Your Body & Ignite Your Potential',
  subheading: "Rehla's premier strength, conditioning & transformation powerhouse equipped with top-tier machinery and certified coaching.",
  location: {
    address: 'Behind Sourabh Restaurant, Opposite to SBI Bank, Rehla, Jharkhand 822124',
    city: 'Rehla',
    state: 'Jharkhand',
    pincode: '822124',
    landmark: 'Behind Sourabh Restaurant, Opp. SBI Bank',
    googleMapsUrl: 'https://maps.google.com/?q=Behind+Sourabh+Restaurant+Opposite+SBI+Bank+Rehla+Jharkhand+822124',
  },
  timings: {
    weekdays: 'Monday to Saturday: 5:00 AM – 9:00 PM',
    sunday: 'Sunday: 4:00 PM – 8:00 PM',
    morningSlot: '5:00 AM – 11:30 AM',
    eveningSlot: '4:00 PM – 9:00 PM',
  },
  contact: {
    instagramHandle: '@arg4fitness',
    instagramUrl: 'https://instagram.com/arg4fitness',
    phone: '+91 98000 00000', // standard call/whatsapp ready
    phoneDisplay: '+91 98000 00000',
    whatsapp: '919800000000',
    email: 'contact@argfitness.in',
  },
  stats: [
    { label: 'Google Rating', value: '5.0 ★', sub: '50+ Verified Reviews' },
    { label: 'Body Transformations', value: '500+', sub: 'Fat Loss & Muscle Gain' },
    { label: 'Open Hours', value: '16 Hrs', sub: 'Early 5 AM to 9 PM' },
    { label: 'Coaching', value: '100%', sub: 'Certified Fitness Trainers' },
  ],
};

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'strength',
    title: 'Strength & Muscle Building',
    shortDesc: 'Progressive overload training with Olympic barbells, heavy dumbbells, and targeted isolation machinery.',
    fullDesc: 'Build raw power, dense muscle mass, and structural strength with customized split routines (Push/Pull/Legs, Upper/Lower) tailored to your lifting level.',
    iconName: 'Dumbbell',
    intensity: 'High',
    duration: '45-60 min/day',
    idealFor: 'Muscle Hypertrophy, Raw Power & Body Recomposition',
    features: [
      'Heavy-duty Olympic power racks & benches',
      'Dumbbells up to 40kg+ & kettlebell suites',
      'Form analysis & spotter assistance',
      'Progressive overload tracking system',
      'Custom muscle split programming'
    ],
    badge: 'Popular',
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'cardio-fatloss',
    title: 'Fat Loss & HIIT Cardio',
    shortDesc: 'Calorie-torching metabolic conditioning routines, commercial treadmills, and high-intensity stamina circuits.',
    fullDesc: 'Burn stubborn fat while preserving lean muscle with science-backed heart-rate zone training, high-energy intervals, and aerobic endurance workouts.',
    iconName: 'Flame',
    intensity: 'High',
    duration: '35-50 min/day',
    idealFor: 'Weight Loss, Belly Fat Reduction & Cardiovascular Stamina',
    features: [
      'Commercial-grade motorized treadmills & cross-trainers',
      'High-energy Tabata & HIIT circuit stations',
      'Target heart rate & calorie burn tracking',
      'Metabolic conditioning guidance',
      'Fat loss nutrition meal templates'
    ],
    badge: 'Fast Results',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'personal-training',
    title: '1-on-1 Personal Training',
    shortDesc: 'Dedicated personal coaching with customized diet charts, biometric tracking, and daily accountability.',
    fullDesc: 'Work side-by-side with certified elite trainers who curate your tailored workout regimen, adjust exercise mechanics, and monitor strict progressive results.',
    iconName: 'Trophy',
    intensity: 'Personalized',
    duration: 'Customized schedule',
    idealFor: 'Guaranteed Transformations, Beginners & Injury Rehabilitation',
    features: [
      'Dedicated certified coach on the floor',
      'Personalized macro-balanced Indian diet plan',
      'Weekly body fat & tape measurement audits',
      'Posture correction & mobility focus',
      'Direct WhatsApp check-ins & habit tracking'
    ],
    badge: 'Elite Coaching',
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'functional-fitness',
    title: 'Functional & Core Fitness',
    shortDesc: 'Full-body agility, athletic core workouts, battle ropes, calisthenics, and functional movement.',
    fullDesc: 'Enhance daily movement capacity, explosiveness, core balance, and joint resilience using dynamic bodyweight and functional apparatus.',
    iconName: 'Zap',
    intensity: 'Moderate-High',
    duration: '40-50 min/day',
    idealFor: 'Mobility, Core Strength, Athleticism & Posture',
    features: [
      'Heavy battle ropes & plyometric boxes',
      'Core conditioning & calisthenics bars',
      'Resistance bands & mobility routines',
      'Full body coordination & agility training',
      'Low-impact joint safety modifications'
    ],
    badge: 'Athletic Agility',
    image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=800&q=80',
  },
];

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'monthly',
    name: 'Starter Monthly',
    duration: '1 Month',
    price: '₹999',
    periodText: '/ month',
    tagline: 'Ideal for getting started and experiencing the gym environment.',
    features: [
      { text: 'Full Gym & Cardio Floor Access', included: true },
      { text: 'Initial Fitness & Form Assessment', included: true },
      { text: 'Standard Locker & Changing Room', included: true },
      { text: 'General Floor Trainer Assistance', included: true },
      { text: 'Personalized Meal Chart', included: false },
      { text: 'Complimentary PT Sessions', included: false },
    ],
  },
  {
    id: 'quarterly',
    name: 'Transformation 3-Month',
    duration: '3 Months',
    price: '₹2,499',
    originalPrice: '₹2,999',
    periodText: '/ 3 months',
    isPopular: true,
    tagline: 'The sweet spot for visible physical transformation and habit building.',
    savings: 'Save ₹500',
    features: [
      { text: 'Full Access to All Strength & Cardio Zones', included: true },
      { text: 'Custom 3-Month Workout Blueprint', included: true, highlight: true },
      { text: 'Personalized Diet & Macro Guidance', included: true, highlight: true },
      { text: '2 Free 1-on-1 Personal Training Sessions', included: true, highlight: true },
      { text: 'Bi-Weekly Body Composition Check', included: true },
      { text: 'Locker & Chilled RO Water Facility', included: true },
    ],
  },
  {
    id: 'yearly',
    name: 'Yearly Elite Pass',
    duration: '12 Months',
    price: '₹7,999',
    originalPrice: '₹11,999',
    periodText: '/ year',
    tagline: 'Best long-term investment for complete lifestyle & physique mastery.',
    savings: 'Save ₹4,000 (Best Value)',
    features: [
      { text: '365 Days Unrestricted All-Access', included: true },
      { text: 'Complete Customized Nutrition & Supplement Guide', included: true, highlight: true },
      { text: '5 Free 1-on-1 Personal Training Sessions', included: true, highlight: true },
      { text: 'Priority Dedicated Locker Assignment', included: true },
      { text: '3 Free Guest Passes for Friends/Family', included: true },
      { text: 'Freeze Membership option (up to 30 days)', included: true },
    ],
  },
];

export const HIGHLIGHTS: HighlightItem[] = [
  {
    id: 'modern-machines',
    title: 'Biomechanically Advanced Equipment',
    description: 'Heavy-duty pin-loaded machines, Olympic platforms, squat racks, and free weights engineered for optimal muscle engagement.',
    icon: 'ShieldCheck',
    stat: '50+',
    statLabel: 'Workout Stations',
  },
  {
    id: 'certified-coaching',
    title: 'Certified & Dedicated Trainers',
    description: 'Experienced trainers on the floor to guide your form, spot your lifts safely, and provide continuous motivation.',
    icon: 'Award',
    stat: '100%',
    statLabel: 'Floor Assistance',
  },
  {
    id: 'hygiene-vibe',
    title: 'Hygienic & Energetic Ambience',
    description: 'Air-conditioned workout zones, spotless sanitized equipment, high-energy surround sound, and positive gym community.',
    icon: 'Sparkles',
    stat: 'Clean',
    statLabel: 'Sanitized Daily',
  },
  {
    id: 'convenient-timing',
    title: 'Flexible Morning & Evening Slots',
    description: 'Open from 5:00 AM early morning until 9:00 PM at night so you never have to miss your daily fitness ritual.',
    icon: 'Clock',
    stat: '16 Hrs',
    statLabel: 'Daily Availability',
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    name: 'Vikash Kumar',
    rating: 5,
    timeAgo: '2 weeks ago',
    avatar: 'VK',
    tag: 'Weight Loss: -8 kg',
    review: 'Best gym in Rehla without a doubt! Equipment is top-tier and brand new. The trainers take special care of beginners and guide posture on every lift. Highly recommended!',
    verified: true,
  },
  {
    id: 'rev-2',
    name: 'Amit Pandey',
    rating: 5,
    timeAgo: '1 month ago',
    avatar: 'AP',
    tag: 'Muscle Gain Program',
    review: 'Joined 3 months ago with the quarterly transformation plan. Gained good muscle definition and strength. Ambience and lighting are energetic and motivating.',
    verified: true,
  },
  {
    id: 'rev-3',
    name: 'Rahul Tiwari',
    rating: 5,
    timeAgo: '3 weeks ago',
    avatar: 'RT',
    tag: 'Personal Training',
    review: 'Opposite to SBI bank, prime location in Rehla. Very clean and hygienic gym with great crowd. Morning 5 AM batch is perfect for working professionals.',
    verified: true,
  },
  {
    id: 'rev-4',
    name: 'Priya Singh',
    rating: 5,
    timeAgo: '2 months ago',
    avatar: 'PS',
    tag: 'Fitness & Cardio',
    review: 'Great environment for female fitness enthusiasts too. Very respectful trainers, safe vibe, and effective cardio HIIT routines that helped me stay active.',
    verified: true,
  },
];

export const FAQS = [
  {
    question: 'Where is ARG FITNESS located in Rehla?',
    answer: 'ARG FITNESS is centrally located in Rehla, Jharkhand (PIN 822124), situated right Behind Sourabh Restaurant and Opposite to SBI Bank.',
  },
  {
    question: 'What are the gym operating hours?',
    answer: 'We are open Monday to Saturday from 5:00 AM to 9:00 PM continuously. On Sundays, we operate a special evening session from 4:00 PM to 8:00 PM.',
  },
  {
    question: 'Do you provide a free trial session?',
    answer: 'Yes! You can claim a 1-day Free Trial Pass to test our machines, meet the trainers, and experience the gym environment before taking a membership.',
  },
  {
    question: 'Is trainer support included in the regular membership?',
    answer: 'Yes, our certified floor trainers are always present on the gym floor to help you with machine setups, basic exercise routines, and lifting safety.',
  },
  {
    question: 'Can beginners join without prior workout experience?',
    answer: 'Absolutely! More than 60% of our members started as complete beginners. Our coaches guide you step-by-step from day one.',
  },
];

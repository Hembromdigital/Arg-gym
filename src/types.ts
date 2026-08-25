export interface ProgramItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  intensity: 'High' | 'Moderate-High' | 'Personalized' | 'All Levels';
  features: string[];
  idealFor: string;
  duration: string;
  badge?: string;
  image: string;
}

export interface MembershipPlan {
  id: string;
  name: string;
  duration: string;
  price: string;
  originalPrice?: string;
  periodText: string;
  isPopular?: boolean;
  tagline: string;
  features: {
    text: string;
    included: boolean;
    highlight?: boolean;
  }[];
  savings?: string;
}

export interface ReviewItem {
  id: string;
  name: string;
  rating: number;
  timeAgo: string;
  avatar: string;
  review: string;
  tag: string;
  verified: boolean;
}

export interface HighlightItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  stat?: string;
  statLabel?: string;
}

export interface BmiResult {
  bmi: number;
  category: 'Underweight' | 'Normal weight' | 'Overweight' | 'Obese';
  color: string;
  healthyWeightRange: string;
  dailyCalories: number;
  waterIntake: string;
  advice: string;
  recommendedProgram: string;
}

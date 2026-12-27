import { Flame, GraduationCap, HeartPulse, House, PiggyBank, Sprout } from 'lucide-react';

export const SCHEMES = [
  {
    area: 'Farming',
    name: 'PM-KISAN',
    summary: 'Income support of ₹6,000 a year for landholding farmer families, paid in three instalments.',
    icon: Sprout,
  },
  {
    area: 'Health',
    name: 'Ayushman Bharat PM-JAY',
    summary: 'Hospital cover of up to ₹5 lakh per family each year for eligible households.',
    icon: HeartPulse,
  },
  {
    area: 'Housing',
    name: 'Pradhan Mantri Awas Yojana, Gramin',
    summary: 'Financial help for eligible rural families to build a permanent house.',
    icon: House,
  },
  {
    area: 'Pension',
    name: 'Atal Pension Yojana',
    summary: 'A guaranteed monthly pension of ₹1,000 to ₹5,000 from age 60, based on what you contribute.',
    icon: PiggyBank,
  },
  {
    area: 'Education',
    name: 'National Scholarship Portal',
    summary: 'One place to apply for scholarships offered by central and state departments.',
    icon: GraduationCap,
  },
  {
    area: 'Household',
    name: 'Pradhan Mantri Ujjwala Yojana',
    summary: 'LPG cooking gas connections for adult women from low-income households.',
    icon: Flame,
  },
];

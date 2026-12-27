import { ClipboardCheck, Languages, MessagesSquare, Mic, ShieldCheck, Zap } from 'lucide-react';
import { ChatVisual, EligibilityVisual, LanguageVisual, VoiceVisual } from '@/components/Features/FeatureVisuals';

export const FEATURES = [
  {
    title: 'AI Chat Assistant',
    description: 'Describe your situation in your own words. You don’t need to know a scheme’s name to find it.',
    icon: MessagesSquare,
    visual: ChatVisual,
    tone: 'blue',
    span: 'lg:col-span-4',
  },
  {
    title: 'Voice Support',
    description: 'Tap the microphone and talk. Replies are read aloud too.',
    icon: Mic,
    visual: VoiceVisual,
    tone: 'plain',
    span: 'lg:col-span-2',
  },
  {
    title: 'Eligibility Checker',
    description: 'A few short questions, checked against each scheme’s rules.',
    icon: ClipboardCheck,
    visual: EligibilityVisual,
    tone: 'plain',
    span: 'lg:col-span-2',
  },
  {
    title: 'Multilingual Support',
    description: 'Switch between English, Hindi and Bengali at any point in the conversation.',
    icon: Languages,
    visual: LanguageVisual,
    tone: 'emerald',
    span: 'lg:col-span-4',
  },
  {
    title: 'Secure Authentication',
    description: 'Your saved schemes and past questions stay behind your own login.',
    icon: ShieldCheck,
    tone: 'plain',
    span: 'lg:col-span-3',
  },
  {
    title: 'Fast Responses',
    description: 'Get a clear answer in seconds instead of searching through long PDFs.',
    icon: Zap,
    tone: 'plain',
    span: 'lg:col-span-3',
  },
];

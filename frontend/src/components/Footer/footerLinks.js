import { PATHS } from '@/routes/paths';
import { MYSCHEME_URL } from '@/utils/constants';

export const FOOTER_GROUPS = [
  {
    title: 'Explore',
    links: [
      { label: 'Ask a question', to: PATHS.chat },
      { label: 'Browse schemes', to: PATHS.schemes },
      { label: 'Features', to: '/#features' },
    ],
  },
  {
    title: 'Account',
    links: [
      { label: 'Log in', to: PATHS.login },
      { label: 'Create an account', to: PATHS.register },
      { label: 'Dashboard', to: PATHS.dashboard },
    ],
  },
  {
    title: 'Help',
    links: [
      { label: 'About', to: PATHS.about },
      { label: 'FAQ', to: '/#faq' },
      { label: 'myScheme portal', href: MYSCHEME_URL },
    ],
  },
];

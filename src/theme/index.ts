export const Candy = {
  Sky: '#007AFF',
  Tomato: '#FF3B30',
  Lemon: '#FFCC00',
  Mint: '#34C759',
  Lime: '#A8E600',
  Grape: '#BF5AF2',
  Bubblegum: '#FF2D92',
  Tangerine: '#FF9500',
};

export const Colors = {
  light: {
    ink: '#1D1D1F',
    inkSoft: '#6E6E73',
    inkFaint: '#8E8E93',
    background: '#F5F5F7',
    surface: '#FFFFFF',
    separator: '#D1D1D6',
    glass: 'rgba(255, 255, 255, 0.3)',
    glassFrost: 'rgba(255, 255, 255, 0.5)',
  },
  dark: {
    ink: '#F5F5F7',
    inkSoft: '#98989D',
    inkFaint: '#8E8E93',
    background: '#000000',
    surface: '#1C1C1E',
    separator: '#38383A',
    glass: 'rgba(255, 255, 255, 0.1)',
    glassFrost: 'rgba(255, 255, 255, 0.2)',
  },
};

export const CardTones = {
  Paper: { gradient: ['#FFFFFF', '#F5F5F7'], ink: '#1D1D1F', accent: Candy.Sky },
  Lavender: { gradient: ['#F3E8FF', '#E9D5FF'], ink: '#4C1D95', accent: Candy.Grape },
  Sage: { gradient: ['#ECFDF5', '#D1FAE5'], ink: '#065F46', accent: Candy.Mint },
  Rose: { gradient: ['#FFF1F2', '#FFE4E6'], ink: '#9F1239', accent: Candy.Bubblegum },
  Peach: { gradient: ['#FFF7ED', '#FFEDD5'], ink: '#9A3412', accent: Candy.Tangerine },
  SkyTone: { gradient: ['#EFF6FF', '#DBEAFE'], ink: '#1E40AF', accent: Candy.Sky },
  Slate: { gradient: ['#F1F5F9', '#E2E8F0'], ink: '#1E293B', accent: Candy.Tomato },
};

export const Typography = {
  Hero: { fontFamily: 'Fraunces-Bold', fontSize: 48, lineHeight: 56, letterSpacing: -0.5 },
  Display: { fontFamily: 'Fraunces-Bold', fontSize: 36, lineHeight: 44, letterSpacing: -0.3 },
  Headline: { fontFamily: 'PlusJakartaSans-Bold', fontSize: 28, lineHeight: 36, letterSpacing: 0 },
  Title: { fontFamily: 'PlusJakartaSans-SemiBold', fontSize: 22, lineHeight: 30, letterSpacing: 0 },
  BodyStrong: { fontFamily: 'PlusJakartaSans-SemiBold', fontSize: 17, lineHeight: 24, letterSpacing: -0.2 },
  Body: { fontFamily: 'PlusJakartaSans-Regular', fontSize: 17, lineHeight: 24, letterSpacing: -0.2 },
  Label: { fontFamily: 'PlusJakartaSans-Medium', fontSize: 15, lineHeight: 20, letterSpacing: 0 },
  Caption: { fontFamily: 'PlusJakartaSans-Regular', fontSize: 13, lineHeight: 18, letterSpacing: 0 },
  Eyebrow: { fontFamily: 'PlusJakartaSans-SemiBold', fontSize: 11, lineHeight: 16, letterSpacing: 1.5 },
  DeskTitle: { fontFamily: 'Fraunces-Bold', fontSize: 20, lineHeight: 28, letterSpacing: -0.2 },
  ToolsTitle: { fontFamily: 'Fraunces-Bold', fontSize: 32, lineHeight: 40, letterSpacing: -0.3 },
  ToolWord: { fontFamily: 'PlusJakartaSans-SemiBold', fontSize: 17, lineHeight: 24, letterSpacing: -0.2 },
  SerifWord: { fontFamily: 'Fraunces-Medium', fontSize: 17, lineHeight: 24, letterSpacing: -0.2 },
  DotTitle: { fontFamily: 'PlusJakartaSans-SemiBold', fontSize: 15, lineHeight: 20, letterSpacing: 0 },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};

export const BorderRadius = {
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
  xxl: 28,
  pill: 50,
};

export const GlassStyle = {
  frost: 0.5,
  lensDepth: 0.5,
  lensStrength: 0.5,
  rimLight: 0.2,
  depth: 1.0,
  prismEdge: 0.0,
};

export const Motion = {
  unfold: { damping: 15, stiffness: 150 },
  fold: { duration: 150, easing: 'ease-out' },
  morph: { damping: 15, stiffness: 150 },
  pop: { damping: 10, stiffness: 200 },
  quick: { duration: 150, easing: 'ease-out' },
  fade: { duration: 200, easing: 'linear' },
  dismiss: { duration: 150, easing: 'ease-in' },
};

export const Feel = {
  Tap: 'light',
  Tick: 'light',
  ToggleOn: 'medium',
  ToggleOff: 'medium',
  Rise: 'light',
  Fall: 'light',
  Press: 'heavy',
  Confirm: 'medium',
  Reject: 'heavy',
  Spin: 'light',
};
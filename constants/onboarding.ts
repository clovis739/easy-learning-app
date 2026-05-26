import type { ImageSource } from 'expo-image';

export type OnboardingSlide = {
  body: string;
  highlight: string;
  image: ImageSource;
  imagePlacement: 'top' | 'bottom';
  titleAfterHighlight?: string;
  titleBeforeHighlight: string;
};

export const onboardingSlides: OnboardingSlide[] = [
  {
    titleBeforeHighlight: 'Find the right past question\nto guarantee your ',
    highlight: 'success',
    body: 'With easy learning, education fits into your life-seamlessly and stress-free. Start today and unlock knowledge on your terms!',
    image: require('@/assets/images/slide1.png'),
    imagePlacement: 'top',
  },
  {
    titleBeforeHighlight: 'Easy learning, when ever &\nwherever ',
    highlight: 'you want',
    body: 'Easy learning, whenever & wherever you want because success starts with the right preparation!',
    image: require('@/assets/images/slide2.png'),
    imagePlacement: 'bottom',
  },
  {
    titleBeforeHighlight: 'Start the journey to\n',
    highlight: 'Excellence',
    titleAfterHighlight: ' & Distinction',
    body: "The difference between good and topper isn’t talent it’s strategy. Past papers + smart revision = your shortcut to the top",
    image: require('@/assets/images/slide3.png'),
    imagePlacement: 'top',
  },
];

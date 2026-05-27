import { InfoCardScreen } from '@/components/profile/info-card-screen';

const aboutSections = [
  {
    title: 'Our History',
    body: 'Here, we will provide some background knowledge about SOFTNOVAN, how it started and how it has grown over time.',
  },
  {
    title: 'Our Mission and values',
    body: 'Here, we will Describe the Company’s purpose and values, and how these shape its approach to education.',
  },
  {
    title: 'Our Facilities',
    body: 'This Highlight the facilities and resources available to students, such as Courses, Past Questions, and their respective answers.',
  },
];

export function AboutUsScreen() {
  return <InfoCardScreen sections={aboutSections} title="About Us!" />;
}

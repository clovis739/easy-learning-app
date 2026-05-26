import type { ImageSource } from 'expo-image';

export type CourseContentTab = 'courses' | 'resources' | 'more';

export type CourseLesson = {
  id: string;
  author: string;
  durationSeconds: number;
  stats: string;
  thumbnail: ImageSource;
  title: string;
  videoUri: string;
};

export type CourseResource = {
  id: string;
  author: string;
  pdfUri: string;
  stats: string;
  title: string;
};

export const courseContentTabs: { key: CourseContentTab; label: string }[] = [
  { key: 'courses', label: 'Courses' },
  { key: 'resources', label: 'Resources' },
  { key: 'more', label: 'More' },
];

export const courseMoreItems = ['FAQ', 'About Us', 'Privacy policies', 'Contact Us', 'Terms & Conditions'];

export function buildCourseLessons(courseId: string, courseTitle: string, thumbnail: ImageSource): CourseLesson[] {
  return Array.from({ length: 8 }, (_, index) => ({
    id: `${courseId}-lesson-${index + 1}`,
    title: `#${index + 1}: Get Started with ${courseTitle}`,
    author: index % 2 === 0 ? 'Programiz' : 'EasyLearning',
    durationSeconds: 3150 + index * 90,
    stats: `${index + 5}k views ${index + 3} weeks ago`,
    thumbnail,
    videoUri: `https://cdn.easylearning.example/courses/${courseId}/lesson-${index + 1}.mp4`,
  }));
}

export function buildCourseResources(courseId: string, courseTitle: string): CourseResource[] {
  return Array.from({ length: 8 }, (_, index) => ({
    id: `${courseId}-resource-${index + 1}`,
    title: `#${index + 1}: Get Started with ${courseTitle}`,
    author: index % 2 === 0 ? 'Programiz' : 'EasyLearning',
    pdfUri: `https://cdn.easylearning.example/courses/${courseId}/resource-${index + 1}.pdf`,
    stats: `${index + 5}k views ${index + 3} weeks ago`,
  }));
}

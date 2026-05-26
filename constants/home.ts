export const homeLearner = {
  name: 'John Doe',
  initials: 'JD',
  notificationCount: 4,
  welcomeMessage: 'Hi, welcome back',
};

export const pastQuestionCategories = [
  { id: 'ui-ux', title: 'UI/UX', icon: require('@/assets/icons/UX.png'), isActive: false },
  { id: 'programming', title: 'Programming', icon: require('@/assets/icons/UX.png'), isActive: false },
  { id: 'case-study', title: 'Case Study', icon: require('@/assets/icons/UX.png'), isActive: false },
  { id: 'more', title: 'More', icon: require('@/assets/icons/UX.png'), isActive: true },
];

export const popularCourses = [
  {
    id: 'c-programming',
    title: 'C programming',
    thumbnail: require('@/assets/images/C-program.png'),
    rating: '3.7',
    students: '5.34 Students',
    canDownload: true,
  },
  {
    id: 'dev-ops',
    title: 'Dev Ops',
    thumbnail: require('@/assets/images/ci-cd.png'),
    rating: '3.7',
    students: '5.34 Students',
    canDownload: true,
  },
  {
    id: 'digital-electronics',
    title: 'Digital Electronics',
    thumbnail: require('@/assets/images/electronic.png'),
    rating: '3.7',
    students: '5.34 Students',
    canDownload: true,
  },
  {
    id: 'ui-ux-course',
    title: 'UI/UX',
    thumbnail: require('@/assets/images/ui-ux.png'),
    rating: '3.7',
    students: '5.34 Students',
    canDownload: true,
  },
  {
    id: 'web-design-development',
    title: 'Web Design & Development',
    thumbnail: require('@/assets/images/web.png'),
    rating: '3.7',
    students: '5.34 Students',
    canDownload: true,
  },
  {
    id: 'cloud-computing',
    title: 'Cloud Computing',
    thumbnail: require('@/assets/images/cloud.png'),
    rating: '3.7',
    students: '5.34 Students',
    canDownload: true,
  },
];

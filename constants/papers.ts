export type PaperItem = {
  id: string;
  author: string;
  category: string;
  pdfUri: string;
  stats: string;
  title: string;
  year: string;
};

// Mock paper records use the same fields expected from a future backend response.
export const paperItems: PaperItem[] = [
  {
    id: 'first-semester-ca-2025',
    title: 'First Semester CA 2025',
    author: 'Programiz',
    category: 'CA',
    year: '2025',
    stats: '5k views 3 weeks ago',
    pdfUri: 'https://cdn.easylearning.example/papers/first-semester-ca-2025.pdf',
  },
  {
    id: 'first-semester-exams-2025',
    title: 'First Semester Exams 2025',
    author: 'Programiz',
    category: 'Exams',
    year: '2025',
    stats: '5k views 3 weeks ago',
    pdfUri: 'https://cdn.easylearning.example/papers/first-semester-exams-2025.pdf',
  },
  {
    id: 'second-semester-ca-2024',
    title: 'Second Semester CA 2024',
    author: 'Programiz',
    category: 'CA',
    year: '2024',
    stats: '5k views 3 weeks ago',
    pdfUri: 'https://cdn.easylearning.example/papers/second-semester-ca-2024.pdf',
  },
  {
    id: 'second-semester-exams-2024',
    title: 'Second Semester Exams 2024',
    author: 'Programiz',
    category: 'Exams',
    year: '2024',
    stats: '5k views 3 weeks ago',
    pdfUri: 'https://cdn.easylearning.example/papers/second-semester-exams-2024.pdf',
  },
  {
    id: 'c-programming-revision',
    title: '#1: Get Started with C Program...',
    author: 'Programiz',
    category: 'Revision',
    year: '2025',
    stats: '5k views 3 weeks ago',
    pdfUri: 'https://cdn.easylearning.example/papers/c-programming-revision.pdf',
  },
];

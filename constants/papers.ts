export type PaperItem = {
  id: string;
  author: string;
  category: string;
  isSolved: boolean;
  pdfUri: string;
  solutionUri?: string;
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
    isSolved: true,
    year: '2025',
    stats: '5k views 3 weeks ago',
    pdfUri: 'https://cdn.easylearning.example/papers/first-semester-ca-2025.pdf',
    solutionUri: 'https://cdn.easylearning.example/corrections/first-semester-ca-2025-solution.pdf',
  },
  {
    id: 'first-semester-exams-2025',
    title: 'First Semester Exams 2025',
    author: 'Programiz',
    category: 'Exams',
    isSolved: true,
    year: '2025',
    stats: '5k views 3 weeks ago',
    pdfUri: 'https://cdn.easylearning.example/papers/first-semester-exams-2025.pdf',
    solutionUri: 'https://cdn.easylearning.example/corrections/first-semester-exams-2025-solution.pdf',
  },
  {
    id: 'second-semester-ca-2024',
    title: 'Second Semester CA 2024',
    author: 'Programiz',
    category: 'CA',
    isSolved: false,
    year: '2024',
    stats: '5k views 3 weeks ago',
    pdfUri: 'https://cdn.easylearning.example/papers/second-semester-ca-2024.pdf',
  },
  {
    id: 'second-semester-exams-2024',
    title: 'Second Semester Exams 2024',
    author: 'Programiz',
    category: 'Exams',
    isSolved: true,
    year: '2024',
    stats: '5k views 3 weeks ago',
    pdfUri: 'https://cdn.easylearning.example/papers/second-semester-exams-2024.pdf',
    solutionUri: 'https://cdn.easylearning.example/corrections/second-semester-exams-2024-solution.pdf',
  },
  {
    id: 'c-programming-revision',
    title: '#1: Get Started with C Program...',
    author: 'Programiz',
    category: 'Revision',
    isSolved: false,
    year: '2025',
    stats: '5k views 3 weeks ago',
    pdfUri: 'https://cdn.easylearning.example/papers/c-programming-revision.pdf',
  },
];

export const correctionItems: PaperItem[] = paperItems
  .filter((paper) => paper.isSolved && paper.solutionUri)
  .map((paper) => ({
    ...paper,
    id: `${paper.id}-solution`,
    title: `${paper.title} Solution`,
    pdfUri: paper.solutionUri ?? paper.pdfUri,
  }));

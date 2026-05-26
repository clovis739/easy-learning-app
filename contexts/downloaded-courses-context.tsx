import { createContext, useContext, useMemo, useState, type PropsWithChildren } from 'react';

type DownloadedCoursesContextValue = {
  deleteDownload: (courseId: string) => void;
  downloadCourse: (courseId: string) => void;
  downloadedCourseIds: string[];
  isDownloaded: (courseId: string) => boolean;
};

const DownloadedCoursesContext = createContext<DownloadedCoursesContextValue | null>(null);

export function DownloadedCoursesProvider({ children }: PropsWithChildren) {
  const [downloadedCourseIds, setDownloadedCourseIds] = useState<string[]>([]);

  function downloadCourse(courseId: string) {
    setDownloadedCourseIds((current) => (current.includes(courseId) ? current : [...current, courseId]));
  }

  function deleteDownload(courseId: string) {
    setDownloadedCourseIds((current) => current.filter((id) => id !== courseId));
  }

  // Centralize downloaded-course state so API-backed persistence can replace this provider later.
  const value = useMemo(
    () => ({
      deleteDownload,
      downloadCourse,
      downloadedCourseIds,
      isDownloaded: (courseId: string) => downloadedCourseIds.includes(courseId),
    }),
    [downloadedCourseIds],
  );

  return <DownloadedCoursesContext.Provider value={value}>{children}</DownloadedCoursesContext.Provider>;
}

export function useDownloadedCourses() {
  const context = useContext(DownloadedCoursesContext);

  if (!context) {
    throw new Error('useDownloadedCourses must be used inside DownloadedCoursesProvider');
  }

  return context;
}

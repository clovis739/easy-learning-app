import { PaperLibraryScreen } from '@/components/papers/papers-screen';
import { correctionItems } from '@/constants/papers';

export function CorrectionsScreen() {
  return (
    <PaperLibraryScreen
      items={correctionItems}
      primaryTabLabel="Solved"
      searchPlaceholder="Search solved corrections..."
      title="Corrections"
    />
  );
}

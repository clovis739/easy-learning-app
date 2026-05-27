import { CorrectionsScreen as CorrectionsTabScreen } from '@/components/papers/corrections-screen';
import { SubscriptionPlanScreen } from '@/components/subscription/subscription-plan-screen';
import { useSubscription } from '@/contexts/subscription-context';

export default function CorrectionsScreen() {
  const { hasPremiumAccess } = useSubscription();

  if (!hasPremiumAccess) {
    return <SubscriptionPlanScreen />;
  }

  return <CorrectionsTabScreen />;
}

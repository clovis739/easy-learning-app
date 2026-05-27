import { createContext, type ReactNode, useContext, useMemo, useState } from 'react';

export type BillingCycle = 'monthly' | 'yearly';
export type PaymentMethodId = 'visa' | 'mastercard' | 'orange-money' | 'mtn-momo';
export type PaymentStatus = 'idle' | 'pending' | 'approved' | 'failed';

type SubscriptionContextValue = {
  billingCycle: BillingCycle;
  hasPremiumAccess: boolean;
  paymentMethod: PaymentMethodId;
  paymentStatus: PaymentStatus;
  approvePayment: () => void;
  resetPaymentStatus: () => void;
  setBillingCycle: (cycle: BillingCycle) => void;
  setPaymentMethod: (method: PaymentMethodId) => void;
  setPaymentStatus: (status: PaymentStatus) => void;
};

const SubscriptionContext = createContext<SubscriptionContextValue | null>(null);

type SubscriptionProviderProps = {
  children: ReactNode;
};

export function SubscriptionProvider({ children }: SubscriptionProviderProps) {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('monthly');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodId>('visa');
  const [paymentStatus, setPaymentStatus] = useState<PaymentStatus>('idle');
  const [hasPremiumAccess, setHasPremiumAccess] = useState(false);

  const value = useMemo(
    () => ({
      billingCycle,
      hasPremiumAccess,
      paymentMethod,
      paymentStatus,
      approvePayment: () => {
        setPaymentStatus('approved');
        setHasPremiumAccess(true);
      },
      resetPaymentStatus: () => setPaymentStatus('idle'),
      setBillingCycle,
      setPaymentMethod,
      setPaymentStatus,
    }),
    [billingCycle, hasPremiumAccess, paymentMethod, paymentStatus],
  );

  return <SubscriptionContext.Provider value={value}>{children}</SubscriptionContext.Provider>;
}

export function useSubscription() {
  const context = useContext(SubscriptionContext);

  if (!context) {
    throw new Error('useSubscription must be used inside SubscriptionProvider');
  }

  return context;
}

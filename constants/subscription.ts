import type { ImageSource } from 'expo-image';

import type { BillingCycle, PaymentMethodId } from '@/contexts/subscription-context';

export type PaymentMethod = {
  acceptsCard: boolean;
  id: PaymentMethodId;
  image: ImageSource;
  label: string;
};

export type SubscriptionPlan = {
  cycle: BillingCycle;
  displayPrice: string;
  features: string[];
  paymentAmount: string;
  period: string;
  savings: string;
  title: string;
};

export const subscriptionPlans: Record<BillingCycle, SubscriptionPlan> = {
  monthly: {
    cycle: 'monthly',
    displayPrice: '$11',
    features: ['All 18 Lesson', 'Source Files', 'Split Payment', 'Lifetime Access', 'Commercial License'],
    paymentAmount: '5,000frs',
    period: '/month',
    savings: 'Save $30',
    title: 'Premium Plan',
  },
  yearly: {
    cycle: 'yearly',
    displayPrice: '$99',
    features: ['All 18 Lesson', 'Source Files', 'Split Payment', 'Lifetime Access', 'Commercial License'],
    paymentAmount: '50,000frs',
    period: '/year',
    savings: 'Save $120',
    title: 'Premium Plan',
  },
};

export const paymentMethods: PaymentMethod[] = [
  {
    acceptsCard: true,
    id: 'visa',
    image: require('@/assets/images/visa_inc_logo.png.png'),
    label: 'Visa',
  },
  {
    acceptsCard: true,
    id: 'mastercard',
    image: require('@/assets/images/mastercard_logo.png.png'),
    label: 'Mastercard',
  },
  {
    acceptsCard: false,
    id: 'orange-money',
    image: require('@/assets/images/orange.png'),
    label: 'Orange Money',
  },
  {
    acceptsCard: false,
    id: 'mtn-momo',
    image: require('@/assets/images/mtn.png'),
    label: 'MTN MoMo',
  },
];

const mtnMomoPrefixes = ['650', '651', '652', '653', '654', '670', '671', '672', '673', '674', '675', '676', '677', '678', '679', '680', '681', '682', '683', '684', '685', '686', '687', '688', '689'];
const orangeMoneyPrefixes = ['655', '656', '657', '658', '659', '690', '691', '692', '693', '694', '695', '696', '697', '698', '699'];

const cameroonMobileMoneyPrefixes: Partial<Record<PaymentMethodId, string[]>> = {
  'mtn-momo': mtnMomoPrefixes,
  'orange-money': orangeMoneyPrefixes,
};

export type CameroonPhoneValidation = {
  error?: string;
  isValid: boolean;
  nationalNumber: string;
};

export function normalizeCameroonPhoneNumber(value: string) {
  const digits = value.replace(/\D/g, '');
  let nationalNumber = digits;

  if (nationalNumber.startsWith('00237')) {
    nationalNumber = nationalNumber.slice(5);
  } else if (nationalNumber.startsWith('237')) {
    nationalNumber = nationalNumber.slice(3);
  }

  if (nationalNumber.startsWith('0') && nationalNumber.length === 10) {
    nationalNumber = nationalNumber.slice(1);
  }

  return nationalNumber;
}

export function validateCameroonMobileMoneyPhone(methodId: PaymentMethodId, value: string): CameroonPhoneValidation {
  const nationalNumber = normalizeCameroonPhoneNumber(value);
  const allowedPrefixes = cameroonMobileMoneyPrefixes[methodId];

  if (!allowedPrefixes) {
    return { isValid: true, nationalNumber };
  }

  if (!nationalNumber) {
    return {
      error: 'Enter a Cameroon mobile money number.',
      isValid: false,
      nationalNumber,
    };
  }

  if (!/^6\d{8}$/.test(nationalNumber)) {
    return {
      error: 'Use a valid Cameroon number like +237 6XX XXX XXX.',
      isValid: false,
      nationalNumber,
    };
  }

  if (!allowedPrefixes.some((prefix) => nationalNumber.startsWith(prefix))) {
    return {
      error: methodId === 'mtn-momo' ? 'Enter a valid MTN Cameroon number.' : 'Enter a valid Orange Cameroon number.',
      isValid: false,
      nationalNumber,
    };
  }

  return { isValid: true, nationalNumber };
}

export const schoolOptions = [
  'University of Lagos',
  'University of Abuja',
  'Yaba College of Technology',
  'Federal Polytechnic Nekede',
  'Lagos State University',
  'University of Ibadan',
  'Covenant University',
];

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const safePasswordPattern = /^[A-Za-z0-9]+$/;

export function validateFullName(value: string) {
  const trimmed = value.trim();

  if (!trimmed) {
    return 'Full name is required.';
  }

  if (trimmed.length < 2) {
    return 'Enter your full name.';
  }

  return '';
}

export function validateSchool(value: string) {
  return value ? '' : 'Select your school.';
}

export function validateEmail(value: string) {
  const trimmed = value.trim();

  if (!trimmed) {
    return 'Email address is required.';
  }

  if (!emailPattern.test(trimmed)) {
    return 'Enter a valid email address.';
  }

  return '';
}

export function validatePassword(value: string) {
  if (!value) {
    return 'Password is required.';
  }

  if (value.length < 8) {
    return 'Password must be at least 8 characters.';
  }

  if (!safePasswordPattern.test(value)) {
    return 'Use letters and numbers only. No spaces or symbols.';
  }

  return '';
}

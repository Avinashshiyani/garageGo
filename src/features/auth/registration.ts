import { z } from 'zod';
import { password, passwordRule } from './password';

export const registrationSchema = z
  .object({
    full_name: z
      .string()
      .trim()
      .min(1, 'Enter your full name.')
      .max(160, 'Use at most 160 characters.'),
    phone: z
      .string()
      .transform(value => value.replace(/[\s()-]/g, ''))
      .refine(value => /^(?:\+?91)?\d{10}$/.test(value), 'Enter a 10-digit phone number.')
      .transform(value => '+91' + value.slice(-10)),
    email: z
      .string()
      .trim()
      .max(254, 'Use at most 254 characters.')
      .pipe(z.email('Enter a valid email address.')),
    password,
    confirmation: z.string().min(1, 'Re-enter your password.'),
    accepted: z.boolean().refine(Boolean, 'Please agree to the terms and privacy policy.'),
  })
  .refine(values => values.password === values.confirmation, {
    path: ['confirmation'],
    message: 'Passwords do not match.',
  });

export type RegistrationValues = z.input<typeof registrationSchema>;

export function getPasswordStrength(value: string) {
  if (!value) {
    return { level: 0, hint: passwordRule } as const;
  }
  if (!password.safeParse(value).success) {
    return { level: 1, hint: 'Weak password' } as const;
  }
  // This meter is guidance only. Registration uses the contract rules above.
  if (value.length >= 14 && new Set(value).size >= 10) {
    return { level: 3, hint: 'Strong password' } as const;
  }
  return { level: 2, hint: 'Medium password' } as const;
}

import { z } from 'zod';

const email = z.email();
export const identifierSchema = z.object({
  identifier: z
    .string()
    .trim()
    .min(1, 'Enter your email or phone number.')
    .max(160, 'Use at most 160 characters.')
    .refine(value => {
      const phone = value.replace(/[\s()-]/g, '');
      return email.safeParse(value).success || /^(?:\d{10}|\+[1-9]\d{6,14})$/.test(phone);
    }, 'Enter a valid email or phone number.'),
});

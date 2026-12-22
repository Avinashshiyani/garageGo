import { z } from 'zod';

const minimumLength = 8;
const digit = /\d/;
const symbol = /[^\p{L}\p{N}\s]/u;

export const passwordRule = 'Use 8-128 characters, a digit and a symbol.';
export const password = z
  .string()
  .min(minimumLength, passwordRule)
  .max(128, passwordRule)
  .regex(digit, passwordRule)
  .regex(symbol, passwordRule);

export function getPasswordRequirements(value: string) {
  return [
    { label: 'At least 8 characters', met: value.length >= minimumLength },
    { label: 'One number', met: digit.test(value) },
    { label: 'One special character', met: symbol.test(value) },
  ];
}

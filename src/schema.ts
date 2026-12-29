import { z } from 'zod'

export const purchase = z.object({
  description: z.string().trim().min(1, 'Enter a description.').max(120),
  amount: z.string().trim()
    .regex(/^\d{1,7}(\.\d{1,2})?$/, 'Use an amount like 20.00.')
    .refine(value => Number(value) > 0, 'Enter more than zero.'),
})
export type Draft = z.infer<typeof purchase>

export function toCents(validAmount: string) {
  const [whole, part = ''] = validAmount.split('.')
  return Number(whole + part.padEnd(2, '0'))
}
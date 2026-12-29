import { Card, CardContent } from '@/components/ui/card'

export function Budget({ spent, limit }: { spent: number; limit: number }) {
  const money = (n: number) => '$' + (n / 100).toFixed(2)
  const pct = Math.round(spent / limit * 100)
  return (
    <Card className="rounded-panel!">
      <CardContent className="grid gap-3">
        <h1 className="text-xl font-bold">Groceries</h1>
        <p className="tabular-nums">{money(spent)} of {money(limit)}</p>
        <progress aria-label="Budget used" max={limit}
          value={Math.min(spent, limit)} className="w-full" />
        <p>{pct}% spent</p>
        <p className={spent > limit ? 'text-expense' : 'text-income'}>
          {spent > limit ? money(spent - limit) + ' over budget'
            : spent === limit ? 'At limit' : money(limit - spent) + ' left'}
        </p>
      </CardContent>
    </Card>
  )
}
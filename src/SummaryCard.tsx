interface SummaryCardProps { title: string; value: string }

export function SummaryCard({title,value}: SummaryCardProps) {
  return <article className="rounded-xl border bg-card p-5">
    <h2 className="text-muted-foreground">{title}</h2>
    <p className="text-2xl font-semibold tabular-nums">{value}</p>
  </article>
}
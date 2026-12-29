import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Budget } from './Budget'
import { SummaryCard } from './SummaryCard'

export default function App() {
  const [spent, setSpent] = useState(20000)
  return (
    <main className="mx-auto grid max-w-lg gap-4 p-6">
      <Budget spent={spent} limit={40000} />
      <Button onClick={() => setSpent(previous => previous + 2000)} className="cursor-pointer">
        Add $20
      </Button>

      <div className="grid gap-4 md:grid-cols-3">
        <SummaryCard title="Income" value="$5,000.00" />
        <SummaryCard title="Expenses" value="$2,150.00" />
        <SummaryCard title="Net" value="$2,850.00" />
      </div>
    </main>
  )
}
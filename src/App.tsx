import {
  QueryClient, QueryClientProvider, useQuery, useMutation, useQueryClient,
} from '@tanstack/react-query'
import { Budget } from './Budget'
import { PurchaseForm } from './PurchaseForm'
import { toCents, type Draft } from './schema'

const client = new QueryClient()
const key = ['demo', 'groceries', '2026-01'] as const
let items = [
  { description: 'Market', cents: 30000 },
  { description: 'Produce', cents: 10000 },
]
async function save(draft: Draft) {
  await new Promise(resolve => setTimeout(resolve, 500))
  if (draft.description === 'Fail') throw new Error('Practice failure')
  items = [{ description: draft.description, cents: toCents(draft.amount) }, ...items]
}

function Month() {
  const cache = useQueryClient()
  const list = useQuery({ queryKey: key, queryFn: async () => [...items] })
  const add = useMutation({
    mutationFn: save,
    onSuccess: () => cache.invalidateQueries({ queryKey: key }),
  })
  if (list.isPending) return <p>Loading…</p>
  if (list.isError) return <p role="alert">Could not load purchases.</p>
  const spent = list.data.reduce((sum, row) => sum + row.cents, 0)
  return (
    <main className="mx-auto grid max-w-lg gap-5 p-6">
      <Budget spent={spent} limit={40000} />
      <PurchaseForm save={add.mutateAsync} />
      <p>Latest purchase: {list.data[0]?.description}</p>
    </main>
  )
}

export default function App() {
  return <QueryClientProvider client={client}><Month /></QueryClientProvider>
}
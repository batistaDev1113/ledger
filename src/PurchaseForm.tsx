import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from './components/ui/button'
import { purchase, type Draft } from './schema'

type Props = { save: (draft: Draft) => Promise<void> }

export function PurchaseForm({ save }: Props) {
  const { register, handleSubmit, reset, setError, formState } =
    useForm<Draft>({ resolver: zodResolver(purchase) })
  const { errors, isSubmitting } = formState
  const submit = handleSubmit(async draft => {
    try {
      await save(draft)
      reset()
    } catch {
      setError('root', { message: 'Could not save. Try again.' })
    }
  })
  return (
    <form onSubmit={submit} noValidate className="grid gap-3">
      <label htmlFor="description">Description</label>
      <input id="description" {...register('description')}
        className="rounded-control border border-input p-3"
        aria-invalid={!!errors.description} />
      {errors.description && <p role="alert">{errors.description.message}</p>}
      <label htmlFor="amount">Amount in USD</label>
      <input id="amount" inputMode="decimal" {...register('amount')}
        className="rounded-control border border-input p-3"
        aria-invalid={!!errors.amount} />
      {errors.amount && <p role="alert">{errors.amount.message}</p>}
      {errors.root && <p role="alert">{errors.root.message}</p>}
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Saving…' : 'Save transaction'}
      </Button>
    </form>
  )
}
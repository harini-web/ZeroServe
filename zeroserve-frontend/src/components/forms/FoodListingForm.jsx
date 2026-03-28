// FoodListingForm.jsx
import { useState } from 'react'
import Button from '../common/Button'

export default function FoodListingForm({ onSubmit }) {
  const [form, setForm] = useState({
    title: '',
    description: '',
    quantity: '',
    pickup_address: '',
    expires_at: '',
  })

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(form)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input name="title" placeholder="Food title" value={form.title} onChange={handleChange} className="w-full rounded-xl border border-slate-300 px-4 py-3" required />
      <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} className="w-full rounded-xl border border-slate-300 px-4 py-3" rows="4" required />
      <input name="quantity" placeholder="Quantity" value={form.quantity} onChange={handleChange} className="w-full rounded-xl border border-slate-300 px-4 py-3" required />
      <input name="pickup_address" placeholder="Pickup address" value={form.pickup_address} onChange={handleChange} className="w-full rounded-xl border border-slate-300 px-4 py-3" required />
      <input name="expires_at" type="datetime-local" value={form.expires_at} onChange={handleChange} className="w-full rounded-xl border border-slate-300 px-4 py-3" required />
      <Button type="submit">Create listing</Button>
    </form>
  )
}

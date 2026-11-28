import { useState } from 'react'
import { Input, Select, TextArea } from './FormControls'
import Spinner from './Spinner'
import { PROPERTY_STATUS } from '../utils/helpers'

const PROPERTY_TYPES = ['APARTMENT', 'HOUSE', 'VILLA', 'PLOT', 'COMMERCIAL', 'STUDIO']

const empty = {
  title: '',
  location: '',
  price: '',
  type: 'APARTMENT',
  status: PROPERTY_STATUS.AVAILABLE,
  description: '',
  imageUrl: '',
  bedrooms: '',
  bathrooms: '',
  area: '',
}

export default function PropertyForm({ initial, submitting, onSubmit, onCancel }) {
  const [form, setForm] = useState({ ...empty, ...(initial || {}) })
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    onSubmit({
      ...form,
      price: Number(form.price) || 0,
      bedrooms: form.bedrooms ? Number(form.bedrooms) : null,
      bathrooms: form.bathrooms ? Number(form.bathrooms) : null,
      area: form.area || null,
    })
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <Input label="Title" value={form.title} onChange={set('title')} placeholder="3BHK lakeview apartment" required />
      <Input label="Location" value={form.location} onChange={set('location')} placeholder="Indiranagar, Bengaluru" required />
      <p className="text-xs text-navy-400">
        The backend currently saves title, location, price, type, and status only. The remaining fields are unavailable.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        <Input label="Price (₹)" type="number" value={form.price} onChange={set('price')} placeholder="7500000" required />
        <Select label="Property type" value={form.type} onChange={set('type')}>
          {PROPERTY_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
        </Select>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <Input label="Bedrooms" type="number" value={form.bedrooms} onChange={set('bedrooms')} placeholder="3" disabled />
        <Input label="Bathrooms" type="number" value={form.bathrooms} onChange={set('bathrooms')} placeholder="2" disabled />
        <Input label="Area (sqft)" value={form.area} onChange={set('area')} placeholder="1200" disabled />
      </div>
      <Select label="Status" value={form.status} onChange={set('status')}>
        {Object.values(PROPERTY_STATUS).map((s) => <option key={s} value={s}>{s}</option>)}
      </Select>
      <Input label="Image URL" value={form.imageUrl} onChange={set('imageUrl')} placeholder="https://… (leave blank to use a default photo)" disabled />
      <TextArea label="Description" value={form.description} onChange={set('description')} placeholder="Describe the property, amenities, surroundings…" disabled />
      <div className="flex justify-end gap-3 pt-2">
        <button type="button" className="btn-secondary" onClick={onCancel}>Cancel</button>
        <button type="submit" className="btn-primary" disabled={submitting}>
          {submitting ? <Spinner size="sm" /> : 'Save property'}
        </button>
      </div>
    </form>
  )
}

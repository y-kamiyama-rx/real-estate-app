import { useState } from 'react'
import type { FormEvent } from 'react'
import type { PropertyInput } from '../types'
import './PropertyForm.css'

interface PropertyFormProps {
  // 編集時は既存の値を初期値として渡す
  initialValues?: PropertyInput
  submitLabel: string
  isSubmitting: boolean
  onSubmit: (input: PropertyInput) => void
  onCancel: () => void
}

const emptyValues: PropertyInput = {
  name: '',
  rent: 0,
  area: '',
  layout: '',
}

function PropertyForm({
  initialValues,
  submitLabel,
  isSubmitting,
  onSubmit,
  onCancel,
}: PropertyFormProps) {
  const [values, setValues] = useState<PropertyInput>(
    initialValues ?? emptyValues,
  )

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    onSubmit(values)
  }

  return (
    <form className="property-form" onSubmit={handleSubmit}>
      <label className="property-form-field">
        <span>物件名</span>
        <input
          type="text"
          value={values.name}
          onChange={(e) => setValues({ ...values, name: e.target.value })}
          required
        />
      </label>

      <label className="property-form-field">
        <span>家賃(円)</span>
        <input
          type="number"
          value={values.rent}
          onChange={(e) =>
            setValues({ ...values, rent: Number(e.target.value) })
          }
          min={0}
          required
        />
      </label>

      <label className="property-form-field">
        <span>エリア</span>
        <input
          type="text"
          value={values.area}
          onChange={(e) => setValues({ ...values, area: e.target.value })}
          required
        />
      </label>

      <label className="property-form-field">
        <span>間取り</span>
        <input
          type="text"
          value={values.layout}
          onChange={(e) => setValues({ ...values, layout: e.target.value })}
          placeholder="例: 1LDK"
          required
        />
      </label>

      <div className="property-form-actions">
        <button type="submit" className="property-form-submit" disabled={isSubmitting}>
          {isSubmitting ? '保存中...' : submitLabel}
        </button>
        <button type="button" className="property-form-cancel" onClick={onCancel}>
          キャンセル
        </button>
      </div>
    </form>
  )
}

export default PropertyForm

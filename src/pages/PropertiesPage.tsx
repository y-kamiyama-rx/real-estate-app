import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import {
  createProperty,
  deleteProperty,
  fetchProperties,
  updateProperty,
} from '../api/properties'
import type { Property, PropertyInput } from '../types'
import PropertyCard from '../components/PropertyCard'
import PropertyForm from '../components/PropertyForm'
import './PropertiesPage.css'

function PropertiesPage() {
  const { session, signOut } = useAuth()
  const navigate = useNavigate()

  const [properties, setProperties] = useState<Property[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  // フォームの表示状態(新規登録中はtrue、編集中は対象の物件を保持)
  const [isCreating, setIsCreating] = useState(false)
  const [editingProperty, setEditingProperty] = useState<Property | null>(
    null,
  )

  const loadProperties = async () => {
    setIsLoading(true)
    setErrorMessage('')
    try {
      const data = await fetchProperties()
      setProperties(data)
    } catch {
      setErrorMessage('物件の取得に失敗しました。')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadProperties()
  }, [])

  const handleLogout = async () => {
    await signOut()
    navigate('/login')
  }

  const handleCreate = async (input: PropertyInput) => {
    if (!session) return
    setIsSubmitting(true)
    setErrorMessage('')
    try {
      const created = await createProperty(input, session.user.id)
      setProperties((prev) => [created, ...prev])
      setIsCreating(false)
    } catch {
      setErrorMessage('物件の登録に失敗しました。')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleUpdate = async (input: PropertyInput) => {
    if (!editingProperty) return
    setIsSubmitting(true)
    setErrorMessage('')
    try {
      const updated = await updateProperty(editingProperty.id, input)
      setProperties((prev) =>
        prev.map((p) => (p.id === updated.id ? updated : p)),
      )
      setEditingProperty(null)
    } catch {
      setErrorMessage('物件の更新に失敗しました。')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDelete = async (property: Property) => {
    if (!window.confirm(`「${property.name}」を削除しますか?`)) return
    setErrorMessage('')
    try {
      await deleteProperty(property.id)
      setProperties((prev) => prev.filter((p) => p.id !== property.id))
    } catch {
      setErrorMessage('物件の削除に失敗しました。')
    }
  }

  const handleStartCreate = () => {
    setEditingProperty(null)
    setIsCreating(true)
  }

  const handleStartEdit = (property: Property) => {
    setIsCreating(false)
    setEditingProperty(property)
  }

  const handleCancelForm = () => {
    setIsCreating(false)
    setEditingProperty(null)
  }

  return (
    <div className="properties-page">
      <header className="properties-header">
        <div>
          <h1>物件一覧</h1>
          <p className="properties-user">{session?.user.email}</p>
        </div>
        <button type="button" className="logout-button" onClick={handleLogout}>
          ログアウト
        </button>
      </header>

      {errorMessage && <p className="properties-error">{errorMessage}</p>}

      {isCreating && (
        <PropertyForm
          submitLabel="登録"
          isSubmitting={isSubmitting}
          onSubmit={handleCreate}
          onCancel={handleCancelForm}
        />
      )}

      {editingProperty && (
        <PropertyForm
          initialValues={{
            name: editingProperty.name,
            rent: editingProperty.rent,
            area: editingProperty.area,
            layout: editingProperty.layout,
          }}
          submitLabel="更新"
          isSubmitting={isSubmitting}
          onSubmit={handleUpdate}
          onCancel={handleCancelForm}
        />
      )}

      {!isCreating && !editingProperty && (
        <button
          type="button"
          className="new-property-button"
          onClick={handleStartCreate}
        >
          + 新規物件を登録
        </button>
      )}

      {isLoading ? (
        <p className="loading-message">読み込み中...</p>
      ) : properties.length === 0 ? (
        <p className="empty-message">登録された物件はありません</p>
      ) : (
        <div className="property-list">
          {properties.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              onEdit={handleStartEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default PropertiesPage

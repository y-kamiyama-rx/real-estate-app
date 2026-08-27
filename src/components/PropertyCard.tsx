import type { Property } from '../types'

interface PropertyCardProps {
  property: Property
  onEdit: (property: Property) => void
  onDelete: (property: Property) => void
}

// 家賃を「¥128,000」のような表示形式に整形する
const formatRent = (rent: number) =>
  `¥${rent.toLocaleString('ja-JP')}`

function PropertyCard({ property, onEdit, onDelete }: PropertyCardProps) {
  return (
    <div className="property-card">
      <h2 className="property-name">{property.name}</h2>
      <p className="property-rent">{formatRent(property.rent)} / 月</p>
      <p className="property-area">{property.area}</p>
      <p className="property-layout">{property.layout}</p>

      <div className="property-card-actions">
        <button
          type="button"
          className="property-edit-button"
          onClick={() => onEdit(property)}
        >
          編集
        </button>
        <button
          type="button"
          className="property-delete-button"
          onClick={() => onDelete(property)}
        >
          削除
        </button>
      </div>
    </div>
  )
}

export default PropertyCard

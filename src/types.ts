// Supabaseのpropertiesテーブルの1レコードに対応する型
export interface Property {
  id: string
  name: string
  // 家賃(円/月)
  rent: number
  area: string
  // 間取り(例: 1LDK)
  layout: string
  user_id: string
  created_at: string
}

// 新規登録・編集フォームで扱う入力値の型(id・user_id・created_atはサーバー側で決まる)
export interface PropertyInput {
  name: string
  rent: number
  area: string
  layout: string
}

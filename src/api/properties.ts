import { supabase } from '../lib/supabase'
import type { Property, PropertyInput } from '../types'

// ログイン中ユーザーが登録した物件を新しい順に取得する(RLSにより自分の物件のみ返る)
export async function fetchProperties(): Promise<Property[]> {
  const { data, error } = await supabase
    .from('properties')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw error
  return data
}

// 物件を新規登録する
export async function createProperty(
  input: PropertyInput,
  userId: string,
): Promise<Property> {
  const { data, error } = await supabase
    .from('properties')
    .insert({ ...input, user_id: userId })
    .select()
    .single()

  if (error) throw error
  return data
}

// 物件を更新する
export async function updateProperty(
  id: string,
  input: PropertyInput,
): Promise<Property> {
  const { data, error } = await supabase
    .from('properties')
    .update(input)
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data
}

// 物件を削除する
export async function deleteProperty(id: string): Promise<void> {
  const { error } = await supabase.from('properties').delete().eq('id', id)
  if (error) throw error
}

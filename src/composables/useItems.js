import { ref, watch } from 'vue'
import { supabase, isSupabaseConfigured, BUCKET } from '../supabase/client'
import { useAuth } from './useAuth'

const SIGNED_URL_TTL = 60 * 60 // 1 hora

const { user } = useAuth()

const items = ref([])
const loading = ref(true)
const error = ref(null)
let channel = null

/** Convierte una fila de Postgres al shape que usan los componentes. */
function normalize(row, signedUrls) {
  return {
    id: row.id,
    name: row.name,
    category: row.category,
    location: row.location,
    description: row.description,
    imagePath: row.image_path,
    imageUrl: row.image_path ? signedUrls.get(row.image_path) || '' : '',
    createdAt: row.created_at,
  }
}

/** El bucket es privado: las fotos necesitan una URL firmada temporal. */
async function signImages(rows) {
  const paths = rows.map((row) => row.image_path).filter(Boolean)
  if (paths.length === 0) return new Map()

  const { data, error: signError } = await supabase.storage
    .from(BUCKET)
    .createSignedUrls(paths, SIGNED_URL_TTL)

  if (signError) {
    console.error('Error al firmar las imágenes:', signError)
    return new Map()
  }

  return new Map(
    (data || []).filter((entry) => entry.signedUrl).map((entry) => [entry.path, entry.signedUrl])
  )
}

async function fetchItems() {
  const { data, error: fetchError } = await supabase
    .from('items')
    .select('*')
    .order('created_at', { ascending: false })

  if (fetchError) {
    console.error('Error al cargar los objetos:', fetchError)
    error.value = fetchError
    loading.value = false
    return
  }

  const signedUrls = await signImages(data)
  items.value = data.map((row) => normalize(row, signedUrls))
  error.value = null
  loading.value = false
}

watch(
  user,
  (currentUser) => {
    if (channel) {
      supabase.removeChannel(channel)
      channel = null
    }

    if (!currentUser || !isSupabaseConfigured) {
      items.value = []
      loading.value = false
      return
    }

    loading.value = true
    fetchItems()

    // Mantiene la lista al día si agregás algo desde otro dispositivo.
    channel = supabase
      .channel('items-changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'items', filter: `owner_id=eq.${currentUser.id}` },
        fetchItems
      )
      .subscribe()
  },
  { immediate: true }
)

async function uploadImage(file) {
  const extension = file.name.split('.').pop() || 'jpg'
  const path = `${user.value.id}/${Date.now()}-${crypto.randomUUID()}.${extension}`

  const { error: uploadError } = await supabase.storage.from(BUCKET).upload(path, file)
  if (uploadError) throw uploadError

  return path
}

async function deleteImage(path) {
  if (!path) return
  const { error: removeError } = await supabase.storage.from(BUCKET).remove([path])
  if (removeError) console.error('Error al borrar la imagen:', removeError)
}

async function addItem({ name, category, location, description, imageFile }) {
  const imagePath = imageFile ? await uploadImage(imageFile) : null

  const { error: insertError } = await supabase.from('items').insert({
    owner_id: user.value.id,
    name,
    category,
    location,
    description: description || '',
    image_path: imagePath,
  })
  if (insertError) throw insertError

  await fetchItems()
}

async function updateItem(id, { name, category, location, description, imageFile, imagePath }) {
  const updates = { name, category, location, description: description || '' }

  if (imageFile) {
    await deleteImage(imagePath)
    updates.image_path = await uploadImage(imageFile)
  }

  const { error: updateError } = await supabase.from('items').update(updates).eq('id', id)
  if (updateError) throw updateError

  await fetchItems()
}

async function deleteItem(item) {
  await deleteImage(item.imagePath)

  const { error: deleteError } = await supabase.from('items').delete().eq('id', item.id)
  if (deleteError) throw deleteError

  await fetchItems()
}

export function useItems() {
  return { items, loading, error, addItem, updateItem, deleteItem }
}

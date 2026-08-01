import { ref } from 'vue'

const isFormOpen = ref(false)
const isDetailOpen = ref(false)
const formMode = ref('add')
const activeItem = ref(null)

function openAddForm() {
  formMode.value = 'add'
  activeItem.value = null
  isDetailOpen.value = false
  isFormOpen.value = true
}

function openEditForm(item) {
  formMode.value = 'edit'
  activeItem.value = item
  isDetailOpen.value = false
  isFormOpen.value = true
}

function closeForm() {
  isFormOpen.value = false
}

function openDetail(item) {
  activeItem.value = item
  isDetailOpen.value = true
}

function closeDetail() {
  isDetailOpen.value = false
}

export function useUI() {
  return {
    isFormOpen,
    isDetailOpen,
    formMode,
    activeItem,
    openAddForm,
    openEditForm,
    closeForm,
    openDetail,
    closeDetail,
  }
}
